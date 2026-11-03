"use client"
import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios';
import { handleApiError } from "../../utils/apiErrorHandler";
const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;
import { MyContext } from '../../context/context'
import { getTranslation } from '../../translations/portfolio'
import MagicalLoader from '../MagicalLoader'
import AccountNotFound from "./AccountNotFound"
import ThemeResolver from '../themes/ThemeResolver'
import { useToast } from '../Toast'

export default function UserPortfolio({ username }) {
    const [userDetails, setUserDetails] = useState(null)
    const [loadingUsers, setLoadingUsers] = useState(true)
    const { data } = useContext(MyContext)
    const currentUsername = data?.user?.username || ""
    const lang = userDetails?.displayLanguage || 'en';
    const [dictionary, setDictionary] = useState(null);
    const [notFound, setNotFound] = useState(false)
    const [previewThemeOverride, setPreviewThemeOverride] = useState(null)
    const toast = useToast();

    useEffect(() => {
        if (typeof window === 'undefined') return;
        const raw = new URLSearchParams(window.location.search).get('theme');
        const parsed = raw ? Number(raw) : null;
        if (parsed && Number.isFinite(parsed) && parsed > 0) {
            setPreviewThemeOverride(parsed);
        } else {
            setPreviewThemeOverride(null);
        }
    }, [username]);

    useEffect(() => {
        const loadTranslation = async () => {
            const dict = await getTranslation(lang);
            setDictionary(dict);
        };
        loadTranslation();
    }, [lang]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const cacheKey = `dp_${username}`;
                const cachedData = localStorage.getItem(cacheKey);

                let parsed = null;
                if (cachedData) {
                    try {
                        parsed = JSON.parse(cachedData);
                        if (parsed?.user) {
                            setUserDetails(parsed.user);
                            setLoadingUsers(false);
                        }
                    } catch (e) {
                        // Ignore cache parse error
                    }
                }

                const params = parsed?.user?.updatedAt ? { lastUpdated: parsed.user.updatedAt } : {};
                const res = await axios.get(`${SERVER_URL}/api/users/${username}`, { params });

                if (res.data?.updated === false && parsed?.user) {
                    return;
                }

                if (res.data?.user) {
                    setUserDetails(res.data.user);

                    localStorage.setItem(cacheKey, JSON.stringify({
                        user: res.data.user,
                        lastUpdated: Date.now()
                    }));
                }

            } catch (error) {
                if (error.response) {
                    const msg = error.response.data.message;
                    const ownerUsername = error.response.data.username || username;
                    if (error.response.status === 404) {
                        if (msg === "User not found") {
                            setNotFound(true);
                        } else if (msg === "No payment found for this user" && currentUsername !== ownerUsername) {
                            setNotFound(true);
                        } else if (msg === "No payment found for this user" && currentUsername === ownerUsername) {
                            toast.error(dictionary?.errors?.noPaymentFound || "No payment was found for your account. Please complete payment to continue.");
                            window.location.href = "https://mylio.site/payment"
                        }
                    } else if (error.response.status === 403 && currentUsername !== ownerUsername) {
                        setNotFound(true);
                    } else if (error.response.status === 403 && currentUsername === ownerUsername) {
                        toast.error(dictionary?.errors?.paymentNotActive || "Your payment is not active. Please complete payment to regain access.");
                        window.location.href = "https://mylio.site/payment"
                    } else {
                        await handleApiError({ error, defaultErrorMsg: dictionary?.errors?.fetchingUserDetails || "Error fetching user details:", toast });
                    }
                } else {
                    await handleApiError({ error, defaultErrorMsg: dictionary?.errors?.networkError || "Network error:", toast });
                }
            } finally {
                setLoadingUsers(false);
            }
        };
        fetchUsers();
    }, [username, currentUsername]);

    if (loadingUsers) return <MagicalLoader />
    if (notFound) return <AccountNotFound />

    const renderTheme = () => {
        if (!userDetails) return <MagicalLoader />
        return <ThemeResolver themeId={previewThemeOverride || userDetails?.theme} userDetails={userDetails} content={dictionary} />
    }

    return <div>{renderTheme()}</div>
}
