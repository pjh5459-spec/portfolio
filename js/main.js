const themeToggleBtn = document.querySelector('#theme-toggle');
const htmlElement = document.documentElement;

const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark') {
    htmlElement.setAttribute('data-theme', 'dark');
    themeToggleBtn.textContent = '라이트 모드';
}

themeToggleBtn.addEventListener('click', () => {

    const isDark = htmlElement.getAttribute('data-theme') === 'dark';

    if (isDark) {
        htmlElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        themeToggleBtn.textContent = '다크 모드';
    } else {
        htmlElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeToggleBtn.textContent = '라이트 모드';
    }
});

const menuToggleBtn = document.querySelector('#menu-toggle');
const navMenu = document.querySelector('nav');

menuToggleBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

const projectList = document.querySelector('#project-list');
const githubUsername = 'pjh5459-spec';

async function loadGitHubProjects() {

    projectList.innerHTML = '<p>GitHub 프로젝트를 불러오는 중입니다...</p>';

    try {
        const response = await fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=6`);
        if (!response.ok) {
            throw new Error('데이터를 불러오지 못했습니다.');
        }
        const repos = await response.json();

        projectList.innerHTML = repos.map(repo => `
      <article class="project-card">
        <h3>${repo.name}</h3>
        <p>${repo.description || '설명이 등록되지 않은 프로젝트입니다.'}</p>
        <p><strong>언어:</strong> ${repo.language || '기타'} | <strong>⭐:</strong> ${repo.stargazers_count}</p>
        <a href="${repo.html_url}" target="_blank" class="btn">코드 보기</a>
      </article>
    `).join('');

} catch (error) {
    projectList.innerHTML = `<p>프로젝트를 불러오는 중 오류가 발생했습니다: ${error.message}</p>`;
  }
}

loadGitHubProjects();

const contactForm = document.querySelector('#contact-form');
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.querySelector('#name').value.trim();
  const email = document.querySelector('#email').value.trim();
  const message = document.querySelector('#message').value.trim();

  if (!name || !email || !message) {
    alert('이름, 이메일, 메시지를 모두 입력해 주세요!');
    return;
  }

  alert(`${name}님, 문의가 정상적으로 접수되었습니다!`);
  contactForm.reset(); 
});