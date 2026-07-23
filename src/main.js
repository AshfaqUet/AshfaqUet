import './style.css';

const app = document.querySelector('#app');
const dataUrl = `${import.meta.env.BASE_URL}data/portfolio.json`;

loadPortfolio();

async function loadPortfolio() {
  try {
    const response = await fetch(dataUrl);

    if (!response.ok) {
      throw new Error(`Could not load portfolio data: ${response.status}`);
    }

    renderPage(await response.json());
  } catch (error) {
    console.error(error);
    app.innerHTML = `
      <main class="page-shell">
        <section class="error-state">
          <p class="eyebrow">Portfolio</p>
          <h1>We could not load the portfolio data.</h1>
          <p>Please check <code>public/data/portfolio.json</code> and try again.</p>
        </section>
      </main>
    `;
  }
}

function renderPage(portfolio) {
  const {
    site = {},
    person = {},
    socialLinks = [],
    services = [],
    about = {},
    skills = [],
    experience = [],
    projects = [],
    githubRepositories = {},
    testimonials = {},
    education = [],
    availability = {},
    contact = {}
  } = portfolio;

  document.title = site.title || `${person.name || 'Software Engineer'} Portfolio`;
  updateMetaDescription(site.description);

  app.innerHTML = `
    ${renderHeader(person, githubRepositories, testimonials)}
    <main>
      ${renderHero(person, socialLinks)}
      ${renderProof(person, skills)}
      ${renderAvailability(availability)}
      ${renderServices(services)}
      ${renderAbout(about)}
      ${renderSkills(skills)}
      ${renderExperience(experience)}
      ${renderProjects(projects)}
      ${renderGitHubRepositories(githubRepositories)}
      ${renderTestimonials(testimonials)}
      ${renderEducation(education)}
      ${renderContact(contact, person, socialLinks)}
    </main>
    ${renderFooter(site, person, socialLinks)}
  `;

  enableNavigation();
}

function renderHeader(person, githubRepositories, testimonials) {
  const initials = (person.name || 'Portfolio')
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2);

  return `
    <header class="site-header">
      <a class="brand" href="#top" aria-label="Back to the top">
        <span class="brand-mark">${escapeHtml(initials)}</span>
        <span>${escapeHtml(person.name || 'Portfolio')}</span>
      </a>
      <button class="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded="false">
        <span></span><span></span>
      </button>
      <nav class="site-nav" aria-label="Primary navigation">
        <a href="#services">Services</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        ${(githubRepositories.repositories || []).length ? `<a href="#github-repositories">${escapeHtml(githubRepositories.navLabel || 'GitHub')}</a>` : ''}
        ${hasTestimonials(testimonials) ? `<a href="#testimonials">${escapeHtml(testimonials.navLabel || 'Recommendations')}</a>` : ''}
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
        <a class="nav-resume" href="${escapeAttribute(person.resumeUrl || '#')}" target="_blank" rel="noreferrer">Download résumé <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  `;
}

function renderHero(person, socialLinks) {
  const profileImage = person.profileImage
    ? `<img src="${escapeAttribute(getImagePath(person.profileImage))}" alt="Portrait of ${escapeAttribute(person.name || 'portfolio owner')}">`
    : '<div class="photo-placeholder">Portrait</div>';

  const socialMarkup = socialLinks
    .map((link) => `<a href="${escapeAttribute(link.url)}" target="_blank" rel="noreferrer">${escapeHtml(link.label)} <span aria-hidden="true">↗</span></a>`)
    .join('');

  return `
    <section class="hero-section" id="top">
      <div class="section-wrap hero-layout">
        <div class="hero-copy reveal">
          <p class="availability-chip"><span class="status-dot"></span>Open to AI, backend & cloud opportunities</p>
          <h1>${escapeHtml(person.name || 'Your Name')}<span class="accent-dot">.</span></h1>
          <p class="hero-role"><span></span>${escapeHtml(person.role || 'Software Engineer')}</p>
          <p class="hero-statement">${escapeHtml(person.tagline || 'I turn complex ideas into dependable digital products.')}</p>
          <div class="hero-actions">
            <a class="button button-dark" href="#contact">Let’s work together <span aria-hidden="true">↘</span></a>
            ${person.resumeUrl ? `<a class="button button-quiet" href="${escapeAttribute(person.resumeUrl)}" target="_blank" rel="noreferrer">View résumé <span aria-hidden="true">↗</span></a>` : ''}
          </div>
          <div class="hero-links">${socialMarkup}</div>
        </div>
        <div class="hero-art reveal reveal-delay">
          <div class="hero-image">${profileImage}</div>
        </div>
      </div>
    </section>
  `;
}

function renderProof(person, skills) {
  const stats = person.stats || [];
  const tools = [...new Set(skills.flatMap((group) => group.items || []))].slice(0, 10);

  return `
    <section class="proof-section" aria-label="Career highlights">
      <div class="section-wrap">
        <div class="proof-grid reveal">
          ${stats.map((item) => `
            <article class="proof-item">
              <strong>${escapeHtml(item.value)}</strong>
              <span>${escapeHtml(item.label)}</span>
            </article>
          `).join('')}
        </div>
        <div class="tool-belt" aria-label="Selected technologies">
          <span class="tool-belt-label">Working with</span>
          <div class="tool-list">${tools.map((tool) => `<span>${escapeHtml(tool)}</span>`).join('')}</div>
        </div>
      </div>
    </section>
  `;
}

function renderAvailability(availability) {
  const opportunities = availability.opportunities || [];

  if (!availability.heading && !opportunities.length) return '';

  return `
    <section class="availability-section">
      <div class="section-wrap availability-layout reveal">
        <div class="availability-heading">
          <p><span class="availability-pulse"></span>${escapeHtml(availability.eyebrow || 'Currently available')}</p>
          <h2>${escapeHtml(availability.heading || 'Open for new opportunities')}</h2>
          ${availability.intro ? `<p class="availability-intro">${escapeHtml(availability.intro)}</p>` : ''}
        </div>
        ${opportunities.length ? `
          <div class="opportunity-list" aria-label="Available engagement types">
            ${opportunities.map((opportunity) => `
              <article class="opportunity-card">
                <span class="opportunity-icon" aria-hidden="true">${renderOpportunityIcon(opportunity.icon)}</span>
                <div>
                  <h3>${escapeHtml(opportunity.title)}</h3>
                  ${opportunity.description ? `<p>${escapeHtml(opportunity.description)}</p>` : ''}
                </div>
              </article>
            `).join('')}
          </div>
        ` : ''}
        <div class="availability-copy">
          <p>${escapeHtml(availability.message || 'I would be glad to discuss how I can contribute to your team or project.')}</p>
          <a class="availability-button" href="${escapeAttribute(availability.ctaUrl || '#contact')}">${escapeHtml(availability.ctaLabel || 'Send me a message')} <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  `;
}

function renderOpportunityIcon(icon) {
  const icons = {
    briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"></rect><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"></path></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>',
    project: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"></path></svg>'
  };

  return icons[icon] || icons.project;
}

function renderServices(services) {
  if (!services.length) return '';

  return `
    <section class="content-section" id="services">
      <div class="section-wrap">
        ${renderSectionHeading('What I do', 'Services for <em>teams & products</em>')}
        <div class="service-grid">
          ${services.map((service) => `
            <article class="service-card reveal">
              <span class="service-number">${escapeHtml(service.number)}</span>
              <h3>${escapeHtml(service.title)}</h3>
              <p>${escapeHtml(service.description)}</p>
              <div class="tag-list">${(service.tags || []).map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}</div>
              <span class="service-engagement">${escapeHtml(service.engagement)}</span>
            </article>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderAbout(about) {
  const details = (about.details || []).map((item) => `<p>${escapeHtml(item)}</p>`).join('');

  return `
    <section class="content-section about-section" id="about">
      <div class="section-wrap about-layout">
        <div class="about-label reveal">
          <p class="eyebrow">About me</p>
          <span class="large-arrow" aria-hidden="true">↘</span>
        </div>
        <div class="about-content reveal">
          <h2>${escapeHtml(about.heading || 'Engineering with curiosity and care.')}</h2>
          <p class="about-intro">${escapeHtml(about.intro || '')}</p>
          <div class="about-details">${details}</div>
        </div>
      </div>
    </section>
  `;
}

function renderSkills(skills) {
  return `
    <section class="content-section skills-section" id="skills">
      <div class="section-wrap">
        ${renderSectionHeading('Technical stack', 'Core skills & <em>expertise</em>')}
        <div class="skill-grid">
          ${skills.map((group) => `
            <article class="skill-card reveal">
              <h3>${escapeHtml(group.category)}</h3>
              <div class="tag-list">${(group.items || []).map((item) => `<span>${escapeHtml(item)}</span>`).join('')}</div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderExperience(experience) {
  return `
    <section class="content-section experience-section" id="experience">
      <div class="section-wrap">
        ${renderSectionHeading('Career history', 'Work <em>experience</em>')}
        <div class="experience-list">
          ${experience.map((item) => `
            <article class="experience-card reveal">
              <span class="timeline-marker" aria-hidden="true"></span>
              <div class="experience-card-body">
                <div class="experience-topline">
                  <p>${escapeHtml(item.company)}${item.location ? ` · ${escapeHtml(item.location)}` : ''}</p>
                  ${item.period ? `<span>${escapeHtml(item.period)}</span>` : ''}
                </div>
                <h3>${escapeHtml(item.role)}</h3>
                <div class="experience-tech">${(item.techStack || []).map((tech) => `<span>${escapeHtml(tech)}</span>`).join('')}</div>
                <ul class="experience-highlights">${(item.highlights || []).map((highlight) => `<li>${escapeHtml(highlight)}</li>`).join('')}</ul>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderProjects(projects) {
  return `
    <section class="content-section projects-section" id="projects">
      <div class="section-wrap">
        ${renderSectionHeading('Featured work', 'Selected <em>projects</em>')}
        <div class="project-grid">
          ${projects.map((project, index) => `
            <article class="project-card reveal">
              <div class="project-topline"><span>P-${String(index + 1).padStart(3, '0')}</span><span>${escapeHtml(project.year || '')}</span></div>
              <h3>${escapeHtml(project.title)}</h3>
              <p>${escapeHtml(project.summary)}</p>
              <div class="tag-list">${(project.techStack || []).map((item) => `<span>${escapeHtml(item)}</span>`).join('')}</div>
              <ul>${(project.highlights || []).map((point) => `<li>${escapeHtml(point)}</li>`).join('')}</ul>
              ${renderProjectLinks(project)}
            </article>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderProjectLinks(project) {
  const links = [];
  if (project.liveUrl) links.push(`<a href="${escapeAttribute(project.liveUrl)}" target="_blank" rel="noreferrer">View project ↗</a>`);
  if (project.repoUrl) links.push(`<a href="${escapeAttribute(project.repoUrl)}" target="_blank" rel="noreferrer">Source code ↗</a>`);
  return links.length ? `<div class="project-links">${links.join('')}</div>` : '';
}

function renderGitHubRepositories(githubRepositories) {
  const repositories = githubRepositories.repositories || [];

  if (!repositories.length) return '';

  const stats = githubRepositories.stats || [];
  const heading = githubRepositories.heading || 'GitHub';
  const headingAccent = githubRepositories.headingAccent || 'repositories';
  const profileUrl = githubRepositories.profileUrl || '';

  return `
    <section class="content-section github-section" id="github-repositories">
      <div class="section-wrap">
        <div class="github-heading reveal">
          ${githubRepositories.eyebrow ? `<p class="github-eyebrow">${escapeHtml(githubRepositories.eyebrow)}</p>` : ''}
          <h2>${escapeHtml(heading)} <em>${escapeHtml(headingAccent)}</em></h2>
        </div>
        ${stats.length ? `
          <div class="github-stats reveal" aria-label="GitHub profile highlights">
            ${stats.map((stat, index) => `
              <article class="github-stat github-stat-${escapeAttribute(getStatTone(stat.tone, index))}">
                ${stat.icon ? `<span class="github-stat-icon" aria-hidden="true">${escapeHtml(stat.icon)}</span>` : ''}
                ${stat.value ? `<strong>${escapeHtml(stat.value)}</strong>` : ''}
                <span>${escapeHtml(stat.label || '')}</span>
              </article>
            `).join('')}
          </div>
        ` : ''}
        <div class="repository-grid">
          ${repositories.map((repository) => renderRepositoryCard(repository)).join('')}
        </div>
        ${profileUrl ? `
          <a class="github-profile-link" href="${escapeAttribute(profileUrl)}" target="_blank" rel="noreferrer">
            <span aria-hidden="true">⌘</span>${escapeHtml(githubRepositories.profileLinkLabel || 'View all repositories on GitHub')} <span aria-hidden="true">→</span>
          </a>
        ` : ''}
      </div>
    </section>
  `;
}

function renderRepositoryCard(repository) {
  const languageColor = getLanguageColor(repository.languageColor);
  const repositoryUrl = repository.url || repository.repoUrl;
  const linkLabel = repository.linkLabel || 'View repo';
  const repositoryAction = repositoryUrl
    ? `<a class="repository-link" href="${escapeAttribute(repositoryUrl)}" target="_blank" rel="noreferrer">${escapeHtml(linkLabel)} <span aria-hidden="true">↗</span></a>`
    : `<span class="repository-link is-disabled" aria-disabled="true">${escapeHtml(linkLabel)} <span aria-hidden="true">↗</span></span>`;

  return `
    <article class="repository-card reveal">
      <div class="repository-topline">
        ${repository.language ? `<span class="repository-language"><i style="--language-color: ${languageColor}" aria-hidden="true"></i>${escapeHtml(repository.language)}</span>` : '<span></span>'}
        ${repository.stars !== undefined && repository.stars !== null ? `<span class="repository-stars" aria-label="${escapeAttribute(`${repository.stars} stars`)}">★ ${escapeHtml(repository.stars)}</span>` : ''}
      </div>
      <h3>${escapeHtml(repository.title || 'Untitled repository')}</h3>
      ${repository.description ? `<p>${escapeHtml(repository.description)}</p>` : ''}
      ${repositoryAction}
    </article>
  `;
}

function getStatTone(tone, index) {
  const allowedTones = ['blue', 'orange', 'green', 'ink'];
  if (allowedTones.includes(tone)) return tone;
  return ['blue', 'orange', 'green', 'ink'][index % 4];
}

function getLanguageColor(color) {
  return /^#[0-9a-f]{3,8}$/i.test(color || '') ? color : '#2563eb';
}

function renderTestimonials(testimonials) {
  const recommendations = testimonials.recommendations || [];
  const summary = testimonials.summary || {};

  if (!hasTestimonials(testimonials)) return '';

  return `
    <section class="content-section testimonials-section" id="testimonials">
      <div class="section-wrap">
        <div class="testimonials-heading reveal">
          ${testimonials.eyebrow ? `<p class="testimonials-eyebrow">${escapeHtml(testimonials.eyebrow)}</p>` : ''}
          <h2>${escapeHtml(testimonials.heading || 'What colleagues')} <em>${escapeHtml(testimonials.headingAccent || 'say')}</em></h2>
        </div>
        <div class="testimonials-grid">
          ${recommendations.map((recommendation, index) => renderTestimonialCard(recommendation, index)).join('')}
          ${summary.title ? renderTestimonialSummary(summary) : ''}
        </div>
      </div>
    </section>
  `;
}

function hasTestimonials(testimonials) {
  return Boolean((testimonials.recommendations || []).length || testimonials.summary?.title);
}

function renderTestimonialCard(recommendation, index) {
  const rating = Math.min(Math.max(Number(recommendation.rating) || 0, 0), 5);
  const initials = recommendation.initials || (recommendation.name || '?')
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2);
  const accentColor = getLanguageColor(recommendation.accentColor || ['#2563eb', '#d97706', '#059669'][index % 3]);
  const linkLabel = recommendation.linkLabel || 'LinkedIn';
  const authorLink = recommendation.url
    ? `<a href="${escapeAttribute(recommendation.url)}" target="_blank" rel="noreferrer">${escapeHtml(linkLabel)}</a>`
    : `<span class="testimonial-link is-disabled" aria-disabled="true">${escapeHtml(linkLabel)}</span>`;

  return `
    <article class="testimonial-card reveal" style="--testimonial-accent: ${accentColor}">
      ${rating ? `<span class="testimonial-rating" aria-label="${escapeAttribute(`${rating} out of 5 stars`)}">${'★'.repeat(rating)}</span>` : ''}
      <span class="testimonial-quote-mark" aria-hidden="true">“</span>
      <blockquote>${escapeHtml(recommendation.quote || '')}</blockquote>
      <footer class="testimonial-author">
        <span class="testimonial-avatar">${escapeHtml(initials)}</span>
        <span class="testimonial-person"><strong>${escapeHtml(recommendation.name || '')}</strong><small>${escapeHtml(recommendation.role || '')}</small></span>
        ${authorLink}
      </footer>
    </article>
  `;
}

function renderTestimonialSummary(summary) {
  const linkLabel = summary.linkLabel || 'LinkedIn';
  const summaryLink = summary.url
    ? `<a href="${escapeAttribute(summary.url)}" target="_blank" rel="noreferrer">${escapeHtml(linkLabel)}</a>`
    : `<span class="testimonial-link is-disabled" aria-disabled="true">${escapeHtml(linkLabel)}</span>`;

  return `
    <article class="testimonial-card testimonial-summary reveal" style="--testimonial-accent: ${getLanguageColor(summary.accentColor || '#2563eb')}">
      ${summary.icon ? `<span class="testimonial-summary-icon" aria-hidden="true">${escapeHtml(summary.icon)}</span>` : ''}
      <div>
        <h3>${escapeHtml(summary.title)}</h3>
        ${summary.description ? `<p>${escapeHtml(summary.description)}</p>` : ''}
      </div>
      ${summaryLink}
    </article>
  `;
}

function renderEducation(education) {
  return `
    <section class="content-section education-section" id="education">
      <div class="section-wrap">
        ${renderSectionHeading('Foundations', 'Education & <em>learning</em>')}
        <div class="education-grid">
          ${education.map((item) => `
            <article class="education-card reveal">
              <span>${escapeHtml(item.period || '')}</span>
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.institution)}</p>
              ${item.details ? `<small>${escapeHtml(item.details)}</small>` : ''}
            </article>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderContact(contact, person, socialLinks) {
  const channels = contact.channels?.length
    ? contact.channels
    : getDefaultContactChannels(contact, person, socialLinks);
  const opportunities = contact.opportunities || [];

  return `
    <section class="contact-section" id="contact">
      <div class="section-wrap contact-layout">
        <div class="contact-copy reveal">
          ${contact.availabilityLabel ? `<p class="contact-availability"><span aria-hidden="true"></span>${escapeHtml(contact.availabilityLabel)}</p>` : ''}
          <h2>${escapeHtml(contact.heading || 'Let’s build something')} <em>${escapeHtml(contact.headingAccent || 'great together')}</em></h2>
          ${contact.message ? `<p class="contact-message">${escapeHtml(contact.message)}</p>` : ''}
          ${channels.length ? `<div class="contact-channels">${channels.map((channel, index) => renderContactChannel(channel, index)).join('')}</div>` : ''}
        </div>
        <div class="contact-opportunities reveal">
          <h3>${escapeHtml(contact.opportunitiesHeading || 'Quick opportunities')}</h3>
          ${contact.opportunitiesIntro ? `<p class="contact-opportunities-intro">${escapeHtml(contact.opportunitiesIntro)}</p>` : ''}
          ${opportunities.length ? `<div class="opportunity-links">${opportunities.map((opportunity, index) => renderContactOpportunity(opportunity, index)).join('')}</div>` : ''}
          <div class="contact-meta">
            ${contact.location ? `<p><span aria-hidden="true">⌖</span>${escapeHtml(contact.location)}</p>` : ''}
            ${contact.responseTime ? `<p>${escapeHtml(contact.responseTime)}</p>` : ''}
          </div>
        </div>
      </div>
    </section>
  `;
}

function getDefaultContactChannels(contact, person, socialLinks) {
  const email = contact.email || person.email;
  const channels = email ? [{ label: 'Email', value: email, url: `mailto:${email}`, icon: '@', accentColor: '#d97706' }] : [];

  socialLinks.forEach((link) => {
    if (!link.url || link.url.startsWith('mailto:')) return;
    channels.push({ label: link.label, value: getDisplayUrl(link.url), url: link.url, icon: link.label.slice(0, 2), accentColor: '#2563eb' });
  });

  if (contact.phone) channels.push({ label: 'Phone / WhatsApp', value: contact.phone, url: `tel:${contact.phone.replaceAll(' ', '')}`, icon: '↗', accentColor: '#059669' });
  return channels;
}

function renderContactChannel(channel, index) {
  const href = channel.url || '';
  const tag = href ? 'a' : 'span';
  const attributes = href ? `href="${escapeAttribute(href)}"${href.startsWith('http') ? ' target="_blank" rel="noreferrer"' : ''}` : 'aria-disabled="true"';
  const accentColor = getLanguageColor(channel.accentColor || ['#d97706', '#2563eb', '#475569', '#059669'][index % 4]);

  return `
    <${tag} class="contact-channel${href ? '' : ' is-disabled'}" ${attributes} style="--channel-accent: ${accentColor}">
      <span class="contact-channel-icon" aria-hidden="true">${escapeHtml(channel.icon || '•')}</span>
      <span><small>${escapeHtml(channel.label || '')}</small><strong>${escapeHtml(channel.value || '')}</strong></span>
      <span class="contact-channel-arrow" aria-hidden="true">↗</span>
    </${tag}>
  `;
}

function renderContactOpportunity(opportunity, index) {
  const href = opportunity.url || '';
  const tag = href ? 'a' : 'span';
  const attributes = href ? `href="${escapeAttribute(href)}"${href.startsWith('http') ? ' target="_blank" rel="noreferrer"' : ''}` : 'aria-disabled="true"';
  const icon = opportunity.icon || ['▣', '◷', '◇', '▱'][index % 4];

  return `<${tag} class="opportunity-link${href ? '' : ' is-disabled'}" ${attributes}><span class="opportunity-link-icon" aria-hidden="true">${escapeHtml(icon)}</span><strong>${escapeHtml(opportunity.title || '')}</strong>${opportunity.status ? `<small>${escapeHtml(opportunity.status)}</small>` : ''}<span class="opportunity-link-arrow" aria-hidden="true">›</span></${tag}>`;
}

function getDisplayUrl(url) {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

function renderFooter(site, person, socialLinks) {
  const links = socialLinks.map((link) => `<a href="${escapeAttribute(link.url)}" target="_blank" rel="noreferrer">${escapeHtml(link.label)}</a>`).join('');
  return `<footer class="site-footer"><div class="section-wrap"><span>© ${new Date().getFullYear()} ${escapeHtml(person.name || '')}</span><span>${links}</span><span>${escapeHtml(site.footerText || '')}</span></div></footer>`;
}

function renderSectionHeading(eyebrow, heading) {
  return `<div class="section-heading reveal"><p class="eyebrow">${escapeHtml(eyebrow)}</p><h2>${heading}</h2></div>`;
}

function enableNavigation() {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.site-nav');

  menuButton?.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  navigation?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('is-open');
      menuButton?.setAttribute('aria-expanded', 'false');
    });
  });

  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
}

function updateMetaDescription(description) {
  const metaTag = document.querySelector('meta[name="description"]') || document.createElement('meta');
  metaTag.setAttribute('name', 'description');
  metaTag.setAttribute('content', description || 'A reusable software engineer portfolio powered by one JSON file.');
  document.head.appendChild(metaTag);
}

function getImagePath(fileName) {
  return `${import.meta.env.BASE_URL}images/${fileName}`;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeAttribute(value) {
  return escapeHtml(value);
}
