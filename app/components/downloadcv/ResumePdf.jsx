import { Page, Text, View, Document, Image, Link, Font, Svg, Path } from '@react-pdf/renderer';
import { getAccentPreset } from './cvTemplates';

Font.register({
  family: 'Roboto',
  fonts: [
    { src: 'https://fonts.gstatic.com/s/roboto/v50/KFOMCnqEu92Fr1ME7kSn66aGLdTylUAMQXC89YmC2DPNWubEbWmT.ttf' },
    { src: 'https://fonts.gstatic.com/s/roboto/v50/KFOMCnqEu92Fr1ME7kSn66aGLdTylUAMQXC89YmC2DPNWuYjammT.ttf', fontWeight: 'bold' },
    { src: 'https://fonts.gstatic.com/s/roboto/v50/KFOKCnqEu92Fr1Mu53ZEC9_Vu3r1gIhOszmOClHrs6ljXfMMLoHQiA8.ttf', fontStyle: 'italic' },
  ],
});

Font.register({
  family: 'Vazirmatn',
  fonts: [
    { src: 'https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/fonts/ttf/Vazirmatn-Regular.ttf' },
    { src: 'https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/fonts/ttf/Vazirmatn-Bold.ttf', fontWeight: 'bold' },
  ],
});

Font.register({
  family: 'Noto Sans JP',
  fonts: [
    { src: 'https://fonts.gstatic.com/s/notosansjp/v55/-F6jfjtqLzI2JPCgQBnw7HFyzSD-AsregP8VFBEj75s.ttf' },
    { src: 'https://fonts.gstatic.com/s/notosansjp/v55/-F6jfjtqLzI2JPCgQBnw7HFyzSD-AsregP8VFPYk75s.ttf', fontWeight: 'bold' },
  ],
});

Font.register({
  family: 'Noto Sans SC',
  fonts: [
    { src: 'https://fonts.gstatic.com/s/notosanssc/v39/k3kCo84MPvpLmixcA63oeAL7Iqp5IZJF9bmaG9_FnYw.ttf' },
    { src: 'https://fonts.gstatic.com/s/notosanssc/v39/k3kCo84MPvpLmixcA63oeAL7Iqp5IZJF9bmaGzjCnYw.ttf', fontWeight: 'bold' },
  ],
});

Font.register({
  family: 'Noto Sans KR',
  fonts: [
    { src: 'https://cdn.jsdelivr.net/npm/@fontsource/noto-sans-kr/files/noto-sans-kr-korean-400-normal.woff' },
    { src: 'https://cdn.jsdelivr.net/npm/@fontsource/noto-sans-kr/files/noto-sans-kr-korean-700-normal.woff', fontWeight: 'bold' },
  ],
});

Font.register({
  family: 'Noto Sans Devanagari',
  fonts: [
    { src: 'https://cdn.jsdelivr.net/npm/@fontsource/noto-sans-devanagari/files/noto-sans-devanagari-devanagari-400-normal.woff' },
    { src: 'https://cdn.jsdelivr.net/npm/@fontsource/noto-sans-devanagari/files/noto-sans-devanagari-devanagari-700-normal.woff', fontWeight: 'bold' },
  ],
});

const makeIcon = (d) => ({ color = '#475569', isRTL = false, size = 7.5 }) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    style={{
      marginRight: isRTL ? 0 : 4,
      marginLeft: isRTL ? 4 : 0,
      marginTop: 1,
      flexShrink: 0,
    }}
  >
    <Path fill={color} d={d} />
  </Svg>
);

const LocationIcon = makeIcon('M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z');
const PhoneIcon = makeIcon('M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z');
const MailIcon = makeIcon('M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z');
const GlobeIcon = makeIcon('M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z');
const LinkedinIcon = makeIcon('M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z');
const GithubIcon = makeIcon('M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12');

const cleanLinkText = (url) => {
  if (!url) return '';
  return String(url).replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/\/$/, '');
};

const getFontFamily = (language) => {
  switch (language) {
    case 'ar': return 'Vazirmatn';
    case 'ja': return 'Noto Sans JP';
    case 'zh': return 'Noto Sans SC';
    case 'ko': return 'Noto Sans KR';
    case 'hi': return 'Noto Sans Devanagari';
    default: return 'Roboto';
  }
};

const hasItems = (arr) => Array.isArray(arr) && arr.length > 0;

const parseBullets = (desc) => {
  if (!desc) return [];
  return String(desc)
    .split('\n')
    .flatMap((line) => {
      const trimmed = line.trim();
      if (!trimmed) return [];
      if (trimmed.includes(' - ') && trimmed.startsWith('-')) {
        return trimmed.split(/\s+-\s+/).map((x) => x.replace(/^[-•]\s*/, '').trim());
      }
      return [trimmed.replace(/^[-•]\s*/, '').trim()];
    })
    .filter(Boolean);
};

const splitLabel = (raw) => {
  const str = String(raw?.name || raw || '').replace(/^[-•]\s*/, '').trim();
  const idx = str.indexOf(':');
  if (idx > 0 && idx < 38) {
    return { title: str.slice(0, idx).trim(), body: str.slice(idx + 1).trim() };
  }
  return { title: '', body: str };
};

const ResumePdf = ({
  userData = {},
  dictionary,
  templateId = 'canva-sidebar',
  accentColor,
}) => {
  const pdfDict = dictionary?.pdf || {
    summary: 'Professional Summary',
    experience: 'Experience',
    skills: 'Skills',
    projects: 'Projects',
    education: 'Education',
    languages: 'Languages',
    certificates: 'Certificates',
    services: 'Services',
    viewProject: 'View Project',
    nameFallback: 'Name',
    titleFallback: 'Professional',
    contact: 'Contact',
  };

  const lang = userData?.displayLanguage || 'en';
  const isRTL = lang === 'ar';
  const fontFamily = getFontFamily(lang);
  const rowDir = isRTL ? 'row-reverse' : 'row';
  const textAlign = isRTL ? 'right' : 'left';

  const preset = getAccentPreset(accentColor || '#0F172A');
  const accent = preset.hex;
  const accentSoft = preset.soft;
  const accentBorder = preset.border;

  const fullName = userData?.fullname || pdfDict.nameFallback;
  const roleTitle = userData?.category || '';
  const photoUrl = userData?.urlimage || null;
  const portfolioUrl = userData?.username ? `https://${userData.username}.mylio.site` : '';

  const contacts = [
    userData?.email && { key: 'email', text: userData.email, href: `mailto:${userData.email}`, Icon: MailIcon },
    userData?.phoneNumber && { key: 'phone', text: userData.phoneNumber, href: `tel:${userData.phoneNumber}`, Icon: PhoneIcon },
    userData?.location && { key: 'loc', text: userData.location, Icon: LocationIcon },
    portfolioUrl && { key: 'web', text: cleanLinkText(portfolioUrl), href: portfolioUrl, Icon: GlobeIcon },
    userData?.socials?.linkedin && { key: 'li', text: cleanLinkText(userData.socials.linkedin), href: userData.socials.linkedin, Icon: LinkedinIcon },
    userData?.socials?.github && { key: 'gh', text: cleanLinkText(userData.socials.github), href: userData.socials.github, Icon: GithubIcon },
  ].filter(Boolean);

  const BulletList = ({ text, color = '#334155', size = 8.4, dotColor = accent }) => {
    const lines = parseBullets(text);
    if (!lines.length) return null;
    return (
      <View style={{ marginTop: 2.5 }}>
        {lines.map((line, i) => (
          <View key={i} style={{ flexDirection: rowDir, marginBottom: 2, alignItems: 'flex-start' }}>
            <Text style={{ fontSize: size, color: dotColor, marginRight: isRTL ? 0 : 4.5, marginLeft: isRTL ? 4.5 : 0 }}>•</Text>
            <Text style={{ fontSize: size, color, lineHeight: 1.42, flex: 1, textAlign }}>{line}</Text>
          </View>
        ))}
      </View>
    );
  };

  const renderExperience = ({ variant = 'standard' } = {}) => {
    if (!hasItems(userData?.experience)) return null;
    return (
      <View>
        {userData.experience.map((exp, i) => (
          <View
            key={i}
            wrap={false}
            style={{
              marginBottom: i === userData.experience.length - 1 ? 0 : 8,
              ...(variant === 'timeline'
                ? {
                    borderLeftWidth: isRTL ? 0 : 1.5,
                    borderRightWidth: isRTL ? 1.5 : 0,
                    borderColor: accentBorder,
                    paddingLeft: isRTL ? 0 : 9,
                    paddingRight: isRTL ? 9 : 0,
                  }
                : variant === 'accent-card'
                ? {
                    backgroundColor: '#F8FAFC',
                    borderLeftWidth: isRTL ? 0 : 3,
                    borderRightWidth: isRTL ? 3 : 0,
                    borderColor: accent,
                    padding: 7.5,
                    borderRadius: 4,
                  }
                : {}),
            }}
          >
            {variant === 'date-left' ? (
              <View style={{ flexDirection: rowDir, gap: 10 }}>
                <View style={{ width: '22%' }}>
                  {(exp.startDate || exp.endDate) && (
                    <Text style={{ fontSize: 7.5, fontWeight: 'bold', color: accent, textAlign }}>
                      {exp.startDate}{exp.endDate ? ` - ${exp.endDate}` : ''}
                    </Text>
                  )}
                </View>
                <View style={{ width: '78%' }}>
                  <Text style={{ fontSize: 9.6, fontWeight: 'bold', color: '#0F172A', textAlign }}>{exp.role}</Text>
                  <Text style={{ fontSize: 8.4, fontWeight: 'bold', color: '#475569', textAlign, marginTop: 1 }}>{exp.company}</Text>
                  <BulletList text={exp.description} />
                </View>
              </View>
            ) : (
              <>
                <View style={{ flexDirection: rowDir, justifyContent: 'space-between', alignItems: 'baseline', gap: 6 }}>
                  <Text style={{ fontSize: 9.5, fontWeight: 'bold', color: '#0F172A', textAlign, flex: 1 }}>
                    {exp.role}{exp.company ? `  |  ${exp.company}` : ''}
                  </Text>
                  {(exp.startDate || exp.endDate) && (
                    <Text style={{ fontSize: 7.6, fontWeight: 'bold', color: accent, flexShrink: 0 }}>
                      {exp.startDate}{exp.endDate ? ` - ${exp.endDate}` : ''}
                    </Text>
                  )}
                </View>
                <BulletList text={exp.description} />
              </>
            )}
          </View>
        ))}
      </View>
    );
  };

  const renderProjects = ({ variant = 'standard' } = {}) => {
    if (!hasItems(userData?.projects)) return null;
    return (
      <View>
        {userData.projects.map((p, i) => (
          <View
            key={i}
            wrap={false}
            style={{
              marginBottom: i === userData.projects.length - 1 ? 0 : 7,
              ...(variant === 'accent-card'
                ? {
                    backgroundColor: '#F8FAFC',
                    borderLeftWidth: isRTL ? 0 : 3,
                    borderRightWidth: isRTL ? 3 : 0,
                    borderColor: accent,
                    padding: 7.5,
                    borderRadius: 4,
                  }
                : {}),
            }}
          >
            <View style={{ flexDirection: rowDir, justifyContent: 'space-between', alignItems: 'baseline', gap: 6 }}>
              <Text style={{ fontSize: 9.3, fontWeight: 'bold', color: '#0F172A', textAlign, flex: 1 }}>{p.title}</Text>
              {p.link && (
                <Link src={p.link} style={{ fontSize: 7.5, color: accent, textDecoration: 'none' }}>
                  {pdfDict.viewProject}
                </Link>
              )}
            </View>
            {p.description && (
              <Text style={{ fontSize: 8.3, color: '#334155', lineHeight: 1.4, marginTop: 2, textAlign }}>
                {p.description}
              </Text>
            )}
            {hasItems(p.technologies) && (
              <Text style={{ fontSize: 7.5, color: '#64748B', marginTop: 2.5, textAlign }}>
                {p.technologies.join('  •  ')}
              </Text>
            )}
          </View>
        ))}
      </View>
    );
  };

  const renderEducation = ({ compact = false } = {}) => {
    if (!hasItems(userData?.education)) return null;
    return (
      <View>
        {userData.education.map((edu, i) => (
          <View key={i} wrap={false} style={{ marginBottom: i === userData.education.length - 1 ? 0 : 6 }}>
            <View style={{ flexDirection: rowDir, justifyContent: 'space-between', alignItems: 'baseline', gap: 6 }}>
              <Text style={{ fontSize: compact ? 8.5 : 9.3, fontWeight: 'bold', color: '#0F172A', textAlign, flex: 1 }}>
                {edu.degree}
              </Text>
              {(edu.startYear || edu.endYear) && (
                <Text style={{ fontSize: 7.5, color: accent, fontWeight: 'bold', flexShrink: 0 }}>
                  {edu.startYear}{edu.endYear ? ` - ${edu.endYear}` : ''}
                </Text>
              )}
            </View>
            <Text style={{ fontSize: compact ? 7.8 : 8.3, color: '#475569', textAlign, marginTop: 1 }}>
              {edu.school}{edu.field ? `  •  ${edu.field}` : ''}
            </Text>
          </View>
        ))}
      </View>
    );
  };

  const renderSkills = ({ mode = 'list', onDark = false } = {}) => {
    if (!hasItems(userData?.skills)) return null;
    if (mode === 'pills') {
      return (
        <View style={{ flexDirection: rowDir, flexWrap: 'wrap', gap: 4 }}>
          {userData.skills.map((sk, i) => {
            const { title, body } = splitLabel(sk);
            return (
              <View
                key={i}
                style={{
                  backgroundColor: onDark ? 'rgba(255,255,255,0.12)' : accentSoft,
                  borderWidth: 0.7,
                  borderColor: onDark ? 'rgba(255,255,255,0.25)' : accentBorder,
                  borderRadius: 4,
                  paddingHorizontal: 6,
                  paddingVertical: 3,
                  marginBottom: 2,
                }}
              >
                <Text style={{ fontSize: 7.6, color: onDark ? '#F8FAFC' : '#0F172A', textAlign }}>
                  {title ? `${title}: ${body}` : body}
                </Text>
              </View>
            );
          })}
        </View>
      );
    }
    if (mode === 'matrix') {
      return (
        <View>
          {userData.skills.map((sk, i) => {
            const { title, body } = splitLabel(sk);
            return (
              <View
                key={i}
                style={{
                  flexDirection: rowDir,
                  borderBottomWidth: i === userData.skills.length - 1 ? 0 : 0.6,
                  borderBottomColor: '#E2E8F0',
                  paddingVertical: 3.5,
                  gap: 8,
                }}
              >
                <Text style={{ width: '28%', fontSize: 8.2, fontWeight: 'bold', color: accent, textAlign }}>
                  {title || pdfDict.skills}
                </Text>
                <Text style={{ width: '72%', fontSize: 8.2, color: '#334155', lineHeight: 1.38, textAlign }}>
                  {body}
                </Text>
              </View>
            );
          })}
        </View>
      );
    }
    return (
      <View>
        {userData.skills.map((sk, i) => {
          const { title, body } = splitLabel(sk);
          return (
            <View key={i} style={{ marginBottom: 4 }}>
              {title ? (
                <Text style={{ fontSize: 8.2, color: onDark ? '#E2E8F0' : '#334155', lineHeight: 1.38, textAlign }}>
                  <Text style={{ fontWeight: 'bold', color: onDark ? '#FFFFFF' : '#0F172A' }}>{title}: </Text>
                  {body}
                </Text>
              ) : (
                <Text style={{ fontSize: 8.2, color: onDark ? '#E2E8F0' : '#334155', lineHeight: 1.38, textAlign }}>
                  • {body}
                </Text>
              )}
            </View>
          );
        })}
      </View>
    );
  };

  const renderLanguages = ({ onDark = false, inline = false } = {}) => {
    if (!hasItems(userData?.languages)) return null;
    if (inline) {
      return (
        <Text style={{ fontSize: 8.4, color: '#334155', lineHeight: 1.45, textAlign }}>
          {userData.languages.map((l) => String(l).trim()).join('   •   ')}
        </Text>
      );
    }
    return (
      <View style={{ flexDirection: rowDir, flexWrap: 'wrap', gap: 5 }}>
        {userData.languages.map((l, i) => (
          <Text
            key={i}
            style={{
              fontSize: 7.8,
              color: onDark ? '#FFFFFF' : '#0F172A',
              backgroundColor: onDark ? 'rgba(255,255,255,0.14)' : accentSoft,
              paddingHorizontal: 6,
              paddingVertical: 2.5,
              borderRadius: 3,
            }}
          >
            {String(l).trim()}
          </Text>
        ))}
      </View>
    );
  };

  const renderCertificates = ({ onDark = false } = {}) => {
    if (!hasItems(userData?.certificates)) return null;
    return (
      <View>
        {userData.certificates.map((c, i) => (
          <View key={i} style={{ marginBottom: 4 }}>
            <Text style={{ fontSize: 8.4, fontWeight: 'bold', color: onDark ? '#FFFFFF' : '#0F172A', textAlign }}>
              {c.title || c.name}
            </Text>
            {c.description && (
              <Text style={{ fontSize: 7.8, color: onDark ? '#CBD5E1' : '#475569', textAlign, marginTop: 1 }}>
                {c.description}
              </Text>
            )}
          </View>
        ))}
      </View>
    );
  };

  const renderServices = () => {
    if (!hasItems(userData?.services)) return null;
    return (
      <View>
        {userData.services.map((srv, i) => {
          const { title, body } = splitLabel(srv);
          return (
            <View key={i} style={{ marginBottom: 4 }}>
              <Text style={{ fontSize: 8.2, color: '#334155', lineHeight: 1.4, textAlign }}>
                {title ? <Text style={{ fontWeight: 'bold', color: '#0F172A' }}>{title}: </Text> : '• '}
                {body}
              </Text>
            </View>
          );
        })}
      </View>
    );
  };

  const renderContactsBlock = ({ onDark = false, inline = false, center = false } = {}) => {
    if (inline) {
      return (
        <View style={{ flexDirection: rowDir, flexWrap: 'wrap', justifyContent: center ? 'center' : 'flex-start', gap: 10 }}>
          {contacts.map((c) => {
            const Icon = c.Icon;
            return (
              <View key={c.key} style={{ flexDirection: rowDir, alignItems: 'center' }}>
                <Icon color={onDark ? '#FFFFFF' : accent} isRTL={isRTL} size={7.5} />
                {c.href ? (
                  <Link src={c.href} style={{ fontSize: 7.9, color: onDark ? '#F1F5F9' : '#334155', textDecoration: 'none' }}>
                    {c.text}
                  </Link>
                ) : (
                  <Text style={{ fontSize: 7.9, color: onDark ? '#F1F5F9' : '#334155' }}>{c.text}</Text>
                )}
              </View>
            );
          })}
        </View>
      );
    }
    return (
      <View>
        {contacts.map((c) => {
          const Icon = c.Icon;
          return (
            <View key={c.key} style={{ flexDirection: rowDir, alignItems: 'flex-start', marginBottom: 4.5 }}>
              <Icon color={onDark ? '#FFFFFF' : accent} isRTL={isRTL} size={7.5} />
              {c.href ? (
                <Link src={c.href} style={{ fontSize: 7.8, color: onDark ? '#E2E8F0' : '#334155', textDecoration: 'none', flex: 1, textAlign }}>
                  {c.text}
                </Link>
              ) : (
                <Text style={{ fontSize: 7.8, color: onDark ? '#E2E8F0' : '#334155', flex: 1, textAlign }}>{c.text}</Text>
              )}
            </View>
          );
        })}
      </View>
    );
  };

  const SectionHeading = ({ title, styleType = 'rule', onDark = false }) => {
    if (styleType === 'pill') {
      return (
        <View style={{ flexDirection: rowDir, marginBottom: 7 }}>
          <View style={{ backgroundColor: accentSoft, borderWidth: 0.7, borderColor: accentBorder, borderRadius: 10, paddingHorizontal: 9, paddingVertical: 2.5 }}>
            <Text style={{ fontSize: 8.2, fontWeight: 'bold', color: accent, textTransform: 'uppercase', letterSpacing: 0.9 }}>
              {title}
            </Text>
          </View>
        </View>
      );
    }
    if (styleType === 'sidebar-dark') {
      return (
        <View style={{ borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.22)', paddingBottom: 3, marginBottom: 6 }}>
          <Text style={{ fontSize: 8.2, fontWeight: 'bold', color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: 1, textAlign }}>
            {title}
          </Text>
        </View>
      );
    }
    if (styleType === 'bar') {
      return (
        <View style={{ flexDirection: rowDir, alignItems: 'center', marginBottom: 7, gap: 6 }}>
          <View style={{ width: 3.5, height: 11, backgroundColor: accent, borderRadius: 1 }} />
          <Text style={{ fontSize: 9.2, fontWeight: 'bold', color: '#0F172A', textTransform: 'uppercase', letterSpacing: 0.8, textAlign }}>
            {title}
          </Text>
        </View>
      );
    }
    return (
      <View style={{ borderBottomWidth: 1.2, borderBottomColor: onDark ? 'rgba(255,255,255,0.25)' : accent, paddingBottom: 3, marginBottom: 7 }}>
        <Text style={{ fontSize: 9.2, fontWeight: 'bold', color: onDark ? '#FFFFFF' : accent, textTransform: 'uppercase', letterSpacing: 0.9, textAlign }}>
          {title}
        </Text>
      </View>
    );
  };

  // =========================================================================
  // 1. ATS HARVARD CLASSIC (Single Column, Centered Header, Recruiter Standard)
  // =========================================================================
  if (templateId === 'ats-harvard') {
    return (
      <Document>
        <Page size="A4" style={{ fontFamily, backgroundColor: '#FFFFFF', padding: 34, color: '#0F172A' }}>
          <View style={{ alignItems: 'center', borderBottomWidth: 1.8, borderBottomColor: '#0F172A', paddingBottom: 10, marginBottom: 14 }}>
            <Text style={{ fontSize: 21, fontWeight: 'bold', color: '#0F172A', textTransform: 'uppercase', letterSpacing: 1.2 }}>
              {fullName}
            </Text>
            {roleTitle && (
              <Text style={{ fontSize: 10, fontWeight: 'bold', color: accent, marginTop: 3 }}>{roleTitle}</Text>
            )}
            <View style={{ marginTop: 6 }}>{renderContactsBlock({ inline: true, center: true })}</View>
          </View>

          {userData?.about && (
            <View style={{ marginBottom: 12 }}>
              <SectionHeading title={pdfDict.summary} />
              <Text style={{ fontSize: 8.6, color: '#334155', lineHeight: 1.48, textAlign }}>{userData.about}</Text>
            </View>
          )}
          {hasItems(userData?.experience) && (
            <View style={{ marginBottom: 12 }}>
              <SectionHeading title={pdfDict.experience} />
              {renderExperience()}
            </View>
          )}
          {hasItems(userData?.education) && (
            <View style={{ marginBottom: 12 }}>
              <SectionHeading title={pdfDict.education} />
              {renderEducation()}
            </View>
          )}
          {hasItems(userData?.projects) && (
            <View style={{ marginBottom: 12 }}>
              <SectionHeading title={pdfDict.projects} />
              {renderProjects()}
            </View>
          )}
          {hasItems(userData?.skills) && (
            <View style={{ marginBottom: 12 }}>
              <SectionHeading title={pdfDict.skills} />
              {renderSkills()}
            </View>
          )}
          {hasItems(userData?.certificates) && (
            <View style={{ marginBottom: 10 }}>
              <SectionHeading title={pdfDict.certificates} />
              {renderCertificates()}
            </View>
          )}
          {hasItems(userData?.languages) && (
            <View>
              <SectionHeading title={pdfDict.languages} />
              {renderLanguages({ inline: true })}
            </View>
          )}
        </Page>
      </Document>
    );
  }

  // =========================================================================
  // 2. ATS EXECUTIVE MODERN (Top Accent Bar + Tinted Strip + Date-Left Columns)
  // =========================================================================
  if (templateId === 'ats-executive') {
    return (
      <Document>
        <Page size="A4" style={{ fontFamily, backgroundColor: '#FFFFFF', color: '#0F172A' }}>
          <View style={{ height: 7, backgroundColor: accent }} />
          <View style={{ paddingHorizontal: 34, paddingTop: 22, paddingBottom: 28 }}>
            <View style={{ marginBottom: 12 }}>
              <Text style={{ fontSize: 22, fontWeight: 'bold', color: '#0F172A', textAlign }}>{fullName}</Text>
              {roleTitle && (
                <Text style={{ fontSize: 10.5, fontWeight: 'bold', color: accent, marginTop: 2, textAlign }}>{roleTitle}</Text>
              )}
            </View>
            <View style={{ backgroundColor: accentSoft, borderWidth: 0.7, borderColor: accentBorder, borderRadius: 4, padding: 8, marginBottom: 14 }}>
              {renderContactsBlock({ inline: true })}
            </View>

            {userData?.about && (
              <View style={{ marginBottom: 13 }}>
                <SectionHeading title={pdfDict.summary} styleType="bar" />
                <Text style={{ fontSize: 8.6, color: '#334155', lineHeight: 1.48, textAlign }}>{userData.about}</Text>
              </View>
            )}
            {hasItems(userData?.experience) && (
              <View style={{ marginBottom: 13 }}>
                <SectionHeading title={pdfDict.experience} styleType="bar" />
                {renderExperience({ variant: 'date-left' })}
              </View>
            )}
            {hasItems(userData?.projects) && (
              <View style={{ marginBottom: 13 }}>
                <SectionHeading title={pdfDict.projects} styleType="bar" />
                {renderProjects()}
              </View>
            )}
            {hasItems(userData?.education) && (
              <View style={{ marginBottom: 13 }}>
                <SectionHeading title={pdfDict.education} styleType="bar" />
                {renderEducation()}
              </View>
            )}
            {hasItems(userData?.skills) && (
              <View style={{ marginBottom: 12 }}>
                <SectionHeading title={pdfDict.skills} styleType="bar" />
                {renderSkills({ mode: 'pills' })}
              </View>
            )}
            {hasItems(userData?.languages) && (
              <View>
                <SectionHeading title={pdfDict.languages} styleType="bar" />
                {renderLanguages({ inline: true })}
              </View>
            )}
          </View>
        </Page>
      </Document>
    );
  }

  // =========================================================================
  // 3. ATS TECHNICAL MATRIX (Left Accent Border Header + Tabular Skill Matrix)
  // =========================================================================
  if (templateId === 'ats-tech') {
    return (
      <Document>
        <Page size="A4" style={{ fontFamily, backgroundColor: '#FFFFFF', padding: 32, color: '#0F172A' }}>
          <View
            style={{
              borderLeftWidth: isRTL ? 0 : 4,
              borderRightWidth: isRTL ? 4 : 0,
              borderColor: accent,
              paddingLeft: isRTL ? 0 : 12,
              paddingRight: isRTL ? 12 : 0,
              marginBottom: 14,
            }}
          >
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#0F172A', textAlign }}>{fullName}</Text>
            {roleTitle && (
              <Text style={{ fontSize: 9.8, fontWeight: 'bold', color: accent, marginTop: 2, textAlign }}>{roleTitle}</Text>
            )}
            <View style={{ marginTop: 6 }}>{renderContactsBlock({ inline: true })}</View>
          </View>

          {userData?.about && (
            <View style={{ marginBottom: 12 }}>
              <SectionHeading title={pdfDict.summary} />
              <Text style={{ fontSize: 8.5, color: '#334155', lineHeight: 1.45, textAlign }}>{userData.about}</Text>
            </View>
          )}
          {hasItems(userData?.skills) && (
            <View style={{ marginBottom: 12 }}>
              <SectionHeading title={pdfDict.skills} />
              {renderSkills({ mode: 'matrix' })}
            </View>
          )}
          {hasItems(userData?.experience) && (
            <View style={{ marginBottom: 12 }}>
              <SectionHeading title={pdfDict.experience} />
              {renderExperience()}
            </View>
          )}
          {hasItems(userData?.projects) && (
            <View style={{ marginBottom: 12 }}>
              <SectionHeading title={pdfDict.projects} />
              {renderProjects()}
            </View>
          )}
          {hasItems(userData?.education) && (
            <View style={{ marginBottom: 10 }}>
              <SectionHeading title={pdfDict.education} />
              {renderEducation()}
            </View>
          )}
          {hasItems(userData?.languages) && (
            <View>
              <SectionHeading title={pdfDict.languages} />
              {renderLanguages({ inline: true })}
            </View>
          )}
        </Page>
      </Document>
    );
  }

  // =========================================================================
  // 4. CANVA DARK SIDEBAR STUDIO (34% Deep Saturated Sidebar + Editorial Main)
  // =========================================================================
  if (templateId === 'canva-sidebar') {
    return (
      <Document>
        <Page size="A4" style={{ fontFamily, flexDirection: rowDir, backgroundColor: '#FFFFFF' }}>
          {/* Full-Height Saturated Dark Sidebar */}
          <View style={{ width: '34%', backgroundColor: accent, padding: 20, color: '#FFFFFF' }}>
            {photoUrl && (
              <View style={{ alignItems: 'center', marginBottom: 14 }}>
                <Image
                  src={photoUrl}
                  style={{ width: 82, height: 82, borderRadius: 41, objectFit: 'cover', borderWidth: 2.5, borderColor: 'rgba(255,255,255,0.45)' }}
                />
              </View>
            )}
            <View style={{ marginBottom: 14 }}>
              <SectionHeading title={pdfDict.contact} styleType="sidebar-dark" />
              {renderContactsBlock({ onDark: true })}
            </View>
            {hasItems(userData?.skills) && (
              <View style={{ marginBottom: 14 }}>
                <SectionHeading title={pdfDict.skills} styleType="sidebar-dark" />
                {renderSkills({ onDark: true })}
              </View>
            )}
            {hasItems(userData?.languages) && (
              <View style={{ marginBottom: 14 }}>
                <SectionHeading title={pdfDict.languages} styleType="sidebar-dark" />
                {renderLanguages({ onDark: true })}
              </View>
            )}
            {hasItems(userData?.certificates) && (
              <View>
                <SectionHeading title={pdfDict.certificates} styleType="sidebar-dark" />
                {renderCertificates({ onDark: true })}
              </View>
            )}
          </View>

          {/* Crisp White Right Editorial Stage */}
          <View style={{ width: '66%', padding: 26 }}>
            <View style={{ borderBottomWidth: 2, borderBottomColor: accent, paddingBottom: 10, marginBottom: 14 }}>
              <Text style={{ fontSize: 22, fontWeight: 'bold', color: '#0F172A', textAlign }}>{fullName}</Text>
              {roleTitle && (
                <Text style={{ fontSize: 10.5, fontWeight: 'bold', color: accent, marginTop: 3, textAlign }}>{roleTitle}</Text>
              )}
            </View>
            {userData?.about && (
              <View style={{ marginBottom: 13 }}>
                <SectionHeading title={pdfDict.summary} styleType="bar" />
                <Text style={{ fontSize: 8.5, color: '#334155', lineHeight: 1.48, textAlign }}>{userData.about}</Text>
              </View>
            )}
            {hasItems(userData?.experience) && (
              <View style={{ marginBottom: 13 }}>
                <SectionHeading title={pdfDict.experience} styleType="bar" />
                {renderExperience({ variant: 'timeline' })}
              </View>
            )}
            {hasItems(userData?.projects) && (
              <View style={{ marginBottom: 13 }}>
                <SectionHeading title={pdfDict.projects} styleType="bar" />
                {renderProjects()}
              </View>
            )}
            {hasItems(userData?.education) && (
              <View>
                <SectionHeading title={pdfDict.education} styleType="bar" />
                {renderEducation()}
              </View>
            )}
          </View>
        </Page>
      </Document>
    );
  }

  // =========================================================================
  // 5. CANVA MODERN BANNER SPLIT (Bold Top Header + 64/36 Two-Column Body)
  // =========================================================================
  if (templateId === 'canva-banner') {
    return (
      <Document>
        <Page size="A4" style={{ fontFamily, backgroundColor: '#FFFFFF' }}>
          <View style={{ backgroundColor: accent, paddingHorizontal: 28, paddingVertical: 22, flexDirection: rowDir, alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 22, fontWeight: 'bold', color: '#FFFFFF', textAlign }}>{fullName}</Text>
              {roleTitle && (
                <Text style={{ fontSize: 10.2, color: 'rgba(255,255,255,0.88)', marginTop: 3, textAlign }}>{roleTitle}</Text>
              )}
              <View style={{ marginTop: 8 }}>{renderContactsBlock({ onDark: true, inline: true })}</View>
            </View>
            {photoUrl && (
              <Image
                src={photoUrl}
                style={{ width: 68, height: 68, borderRadius: 12, objectFit: 'cover', borderWidth: 2, borderColor: 'rgba(255,255,255,0.55)' }}
              />
            )}
          </View>

          <View style={{ padding: 26, flexDirection: rowDir, gap: 18 }}>
            <View style={{ width: '64%' }}>
              {userData?.about && (
                <View style={{ marginBottom: 13 }}>
                  <SectionHeading title={pdfDict.summary} />
                  <Text style={{ fontSize: 8.5, color: '#334155', lineHeight: 1.46, textAlign }}>{userData.about}</Text>
                </View>
              )}
              {hasItems(userData?.experience) && (
                <View style={{ marginBottom: 13 }}>
                  <SectionHeading title={pdfDict.experience} />
                  {renderExperience()}
                </View>
              )}
              {hasItems(userData?.projects) && (
                <View>
                  <SectionHeading title={pdfDict.projects} />
                  {renderProjects()}
                </View>
              )}
            </View>

            <View style={{ width: '36%', borderLeftWidth: isRTL ? 0 : 1, borderRightWidth: isRTL ? 1 : 0, borderColor: '#E2E8F0', paddingLeft: isRTL ? 0 : 14, paddingRight: isRTL ? 14 : 0 }}>
              {hasItems(userData?.skills) && (
                <View style={{ marginBottom: 13 }}>
                  <SectionHeading title={pdfDict.skills} />
                  {renderSkills({ mode: 'pills' })}
                </View>
              )}
              {hasItems(userData?.education) && (
                <View style={{ marginBottom: 13 }}>
                  <SectionHeading title={pdfDict.education} />
                  {renderEducation({ compact: true })}
                </View>
              )}
              {hasItems(userData?.languages) && (
                <View style={{ marginBottom: 13 }}>
                  <SectionHeading title={pdfDict.languages} />
                  {renderLanguages()}
                </View>
              )}
              {hasItems(userData?.services) && (
                <View>
                  <SectionHeading title={pdfDict.services} />
                  {renderServices()}
                </View>
              )}
            </View>
          </View>
        </Page>
      </Document>
    );
  }

  // =========================================================================
  // 6. CANVA CREATIVE TIMELINE (Corner Accent Block + Ring Portrait + Tinted Rail)
  // =========================================================================
  if (templateId === 'canva-ribbon') {
    return (
      <Document>
        <Page size="A4" style={{ fontFamily, backgroundColor: '#FFFFFF', padding: 26 }}>
          {/* Creative Top Split Header */}
          <View style={{ flexDirection: rowDir, gap: 14, marginBottom: 16, alignItems: 'center' }}>
            {photoUrl && (
              <View style={{ padding: 3, borderRadius: 42, borderWidth: 2, borderColor: accent }}>
                <Image src={photoUrl} style={{ width: 72, height: 72, borderRadius: 36, objectFit: 'cover' }} />
              </View>
            )}
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 22, fontWeight: 'bold', color: '#0F172A', textAlign }}>{fullName}</Text>
              {roleTitle && (
                <View style={{ flexDirection: rowDir, marginTop: 3 }}>
                  <View style={{ backgroundColor: accent, borderRadius: 10, paddingHorizontal: 8, paddingVertical: 2 }}>
                    <Text style={{ fontSize: 8.5, fontWeight: 'bold', color: '#FFFFFF' }}>{roleTitle}</Text>
                  </View>
                </View>
              )}
              {userData?.about && (
                <Text style={{ fontSize: 8.2, color: '#475569', lineHeight: 1.42, marginTop: 6, textAlign }}>
                  {userData.about}
                </Text>
              )}
            </View>
          </View>

          <View style={{ flexDirection: rowDir, gap: 16 }}>
            <View style={{ width: '64%' }}>
              {hasItems(userData?.experience) && (
                <View style={{ marginBottom: 13 }}>
                  <SectionHeading title={pdfDict.experience} styleType="bar" />
                  {renderExperience({ variant: 'timeline' })}
                </View>
              )}
              {hasItems(userData?.projects) && (
                <View style={{ marginBottom: 13 }}>
                  <SectionHeading title={pdfDict.projects} styleType="bar" />
                  {renderProjects()}
                </View>
              )}
              {hasItems(userData?.education) && (
                <View>
                  <SectionHeading title={pdfDict.education} styleType="bar" />
                  {renderEducation()}
                </View>
              )}
            </View>

            {/* Tinted Right Studio Info Card */}
            <View style={{ width: '36%', backgroundColor: accentSoft, borderWidth: 0.8, borderColor: accentBorder, borderRadius: 8, padding: 12 }}>
              <View style={{ marginBottom: 12 }}>
                <SectionHeading title={pdfDict.contact} />
                {renderContactsBlock()}
              </View>
              {hasItems(userData?.skills) && (
                <View style={{ marginBottom: 12 }}>
                  <SectionHeading title={pdfDict.skills} />
                  {renderSkills()}
                </View>
              )}
              {hasItems(userData?.languages) && (
                <View style={{ marginBottom: 12 }}>
                  <SectionHeading title={pdfDict.languages} />
                  {renderLanguages()}
                </View>
              )}
              {hasItems(userData?.certificates) && (
                <View>
                  <SectionHeading title={pdfDict.certificates} />
                  {renderCertificates()}
                </View>
              )}
            </View>
          </View>
        </Page>
      </Document>
    );
  }

  // =========================================================================
  // 7. CANVA WARM EDITORIAL CARD (Tinted Header Band + Pill Badges + Airy Grid)
  // =========================================================================
  if (templateId === 'canva-editorial') {
    return (
      <Document>
        <Page size="A4" style={{ fontFamily, backgroundColor: '#FFFFFF' }}>
          <View style={{ backgroundColor: accentSoft, borderBottomWidth: 1.5, borderBottomColor: accentBorder, paddingHorizontal: 28, paddingVertical: 20, flexDirection: rowDir, alignItems: 'center', gap: 16 }}>
            {photoUrl && (
              <Image
                src={photoUrl}
                style={{ width: 68, height: 76, borderRadius: 8, objectFit: 'cover', borderWidth: 2, borderColor: '#FFFFFF' }}
              />
            )}
            <View style={{ flex: 1 }}>
              {roleTitle && (
                <Text style={{ fontSize: 8.2, fontWeight: 'bold', color: accent, textTransform: 'uppercase', letterSpacing: 1.2, textAlign }}>
                  {roleTitle}
                </Text>
              )}
              <Text style={{ fontSize: 22, fontWeight: 'bold', color: '#0F172A', marginTop: 2, textAlign }}>{fullName}</Text>
              <View style={{ marginTop: 7 }}>{renderContactsBlock({ inline: true })}</View>
            </View>
          </View>

          <View style={{ padding: 26 }}>
            {userData?.about && (
              <View style={{ marginBottom: 14 }}>
                <SectionHeading title={pdfDict.summary} styleType="pill" />
                <Text style={{ fontSize: 8.6, color: '#334155', lineHeight: 1.48, textAlign }}>{userData.about}</Text>
              </View>
            )}
            <View style={{ flexDirection: rowDir, gap: 18 }}>
              <View style={{ width: '63%' }}>
                {hasItems(userData?.experience) && (
                  <View style={{ marginBottom: 13 }}>
                    <SectionHeading title={pdfDict.experience} styleType="pill" />
                    {renderExperience()}
                  </View>
                )}
                {hasItems(userData?.projects) && (
                  <View>
                    <SectionHeading title={pdfDict.projects} styleType="pill" />
                    {renderProjects()}
                  </View>
                )}
              </View>
              <View style={{ width: '37%' }}>
                {hasItems(userData?.education) && (
                  <View style={{ marginBottom: 13 }}>
                    <SectionHeading title={pdfDict.education} styleType="pill" />
                    {renderEducation({ compact: true })}
                  </View>
                )}
                {hasItems(userData?.skills) && (
                  <View style={{ marginBottom: 13 }}>
                    <SectionHeading title={pdfDict.skills} styleType="pill" />
                    {renderSkills({ mode: 'pills' })}
                  </View>
                )}
                {hasItems(userData?.languages) && (
                  <View>
                    <SectionHeading title={pdfDict.languages} styleType="pill" />
                    {renderLanguages()}
                  </View>
                )}
              </View>
            </View>
          </View>
        </Page>
      </Document>
    );
  }

  // =========================================================================
  // 8. CANVA EXECUTIVE SPINE (Thick Colored Outer Edge Spine + Dark Identity Card)
  // =========================================================================
  return (
    <Document>
      <Page size="A4" style={{ fontFamily, flexDirection: rowDir, backgroundColor: '#FFFFFF' }}>
        <View style={{ width: 12, backgroundColor: accent }} />
        <View style={{ flex: 1, padding: 24 }}>
          <View style={{ backgroundColor: '#0F172A', borderRadius: 8, padding: 16, flexDirection: rowDir, alignItems: 'center', gap: 14, marginBottom: 15 }}>
            {photoUrl && (
              <Image
                src={photoUrl}
                style={{ width: 62, height: 62, borderRadius: 31, objectFit: 'cover', borderWidth: 2, borderColor: accent }}
              />
            )}
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', textAlign }}>{fullName}</Text>
              {roleTitle && (
                <Text style={{ fontSize: 9.6, fontWeight: 'bold', color: '#CBD5E1', marginTop: 2, textAlign }}>{roleTitle}</Text>
              )}
              <View style={{ marginTop: 6 }}>{renderContactsBlock({ onDark: true, inline: true })}</View>
            </View>
          </View>

          {userData?.about && (
            <View style={{ marginBottom: 12 }}>
              <SectionHeading title={pdfDict.summary} styleType="bar" />
              <Text style={{ fontSize: 8.5, color: '#334155', lineHeight: 1.46, textAlign }}>{userData.about}</Text>
            </View>
          )}
          {hasItems(userData?.experience) && (
            <View style={{ marginBottom: 12 }}>
              <SectionHeading title={pdfDict.experience} styleType="bar" />
              {renderExperience({ variant: 'accent-card' })}
            </View>
          )}
          {hasItems(userData?.projects) && (
            <View style={{ marginBottom: 12 }}>
              <SectionHeading title={pdfDict.projects} styleType="bar" />
              {renderProjects({ variant: 'accent-card' })}
            </View>
          )}
          <View style={{ flexDirection: rowDir, gap: 16 }}>
            <View style={{ width: '50%' }}>
              {hasItems(userData?.education) && (
                <View>
                  <SectionHeading title={pdfDict.education} styleType="bar" />
                  {renderEducation({ compact: true })}
                </View>
              )}
            </View>
            <View style={{ width: '50%' }}>
              {hasItems(userData?.skills) && (
                <View style={{ marginBottom: 10 }}>
                  <SectionHeading title={pdfDict.skills} styleType="bar" />
                  {renderSkills({ mode: 'pills' })}
                </View>
              )}
              {hasItems(userData?.languages) && (
                <View>
                  <SectionHeading title={pdfDict.languages} styleType="bar" />
                  {renderLanguages()}
                </View>
              )}
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
};

export default ResumePdf;
