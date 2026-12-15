
const STATE = {
  theme: localStorage.getItem('theme') || 'light', 
  isMenuOpen: false,                              
  projects: []                                    
};


const htmlElement = document.documentElement;
const themeToggleBtn = document.querySelector('#theme-toggle');
const menuToggleBtn = document.querySelector('#menu-toggle');
const navMenu = document.querySelector('nav');
const header = document.querySelector('header');
const scrollTopBtn = document.querySelector('#scroll-top');
const projectList = document.querySelector('#project-list');
const contactForm = document.querySelector('#contact-form');


function applyTheme() {
  const isDark = STATE.theme === 'dark';
  htmlElement.classList.toggle('dark', isDark); 
  if (isDark) {
    htmlElement.setAttribute('data-theme', 'dark');
    themeToggleBtn.textContent = '라이트 모드';
  } else {
    htmlElement.removeAttribute('data-theme');
    themeToggleBtn.textContent = '다크 모드';
  }
  localStorage.setItem('theme', STATE.theme);   
}


applyTheme();
themeToggleBtn.addEventListener('click', () => {
  STATE.theme = STATE.theme === 'dark' ? 'light' : 'dark'; 
  applyTheme();                                        
});


menuToggleBtn.addEventListener('click', () => {
  STATE.isMenuOpen = !STATE.isMenuOpen;
  navMenu.classList.toggle('active', STATE.isMenuOpen);
});

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' }); 
});


function renderProjects() {

  if (STATE.projects.length === 0) {
    projectList.innerHTML = '<p>표시할 공개 프로젝트가 없습니다.</p>';
    return;
  }

  projectList.innerHTML = STATE.projects.map(repo => `
    <article class="project-card">
      <h3>${repo.name}</h3>
      <p>${repo.description || '설명이 등록되지 않은 프로젝트입니다.'}</p>
      <p><strong>언어:</strong> ${repo.language || '기타'} | <strong>⭐:</strong> ${repo.stargazers_count}</p>
      <a href="${repo.html_url}" target="_blank" class="btn">코드 보기</a>
    </article>
  `).join('');
}

async function loadGitHubProjects() {
  projectList.innerHTML = '<p>GitHub 프로젝트를 불러오는 중입니다...</p>';

  try {
    const response = await fetch('https://api.github.com/users/pjh5459-spec/repos?sort=updated&per_page=6');
    if (!response.ok) {
      throw new Error(`HTTP 오류 (${response.status})`);
    }

    const repos = await response.json();

    STATE.projects = repos.filter(repo => !repo.fork);
    renderProjects();
  } catch (error) {
    projectList.innerHTML = `<p>프로젝트를 불러오는 중 오류가 발생했습니다: ${error.message}</p>`;
  }
}

loadGitHubProjects();

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const nameInput = document.querySelector('#name');
  const emailInput = document.querySelector('#email');
  const messageInput = document.querySelector('#message');

  const nameError = document.querySelector('#name-error');
  const emailError = document.querySelector('#email-error');
  const messageError = document.querySelector('#message-error');
  const feedback = document.querySelector('#form-feedback');

  nameError.textContent = '';
  emailError.textContent = '';
  messageError.textContent = '';
  feedback.textContent = '';

  let isValid = true;

  if (!nameInput.value.trim()) {
    nameError.textContent = '이름을 입력해 주세요.';
    isValid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailInput.value.trim() || !emailPattern.test(emailInput.value.trim())) {
    emailError.textContent = '올바른 이메일 주소를 입력해 주세요.';
    isValid = false;
  }

  if (!messageInput.value.trim()) {
    messageError.textContent = '메시지 내용을 입력해 주세요.';
    isValid = false;
  }

  if (!isValid) return;

  feedback.textContent = `${nameInput.value.trim()}님, 메시지가 정상적으로 접수되었습니다!`;
  contactForm.reset();
});