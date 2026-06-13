document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const vibeButtons = document.querySelectorAll('.vibe-btn');
  const targetCard = document.getElementById('target-card');
  const scanBar = document.getElementById('scan-bar');
  const codeOutput = document.getElementById('code-output');
  
  const cardTitle = targetCard.querySelector('.card-main-title');
  const cardDesc = targetCard.querySelector('.card-main-desc');
  const cardBadge = targetCard.querySelector('.card-badge');
  const designerName = document.getElementById('designer-name-txt');
  const designerRole = targetCard.querySelector('.designer-role');
  const designerAvatar = document.getElementById('designer-avatar-img');
  
  const promptInput = document.getElementById('prompt-input');
  const btnCustomPrompt = document.getElementById('btn-custom-prompt');

  const mainGlow1 = document.getElementById('main-glow-1');
  const mainGlow2 = document.getElementById('main-glow-2');

  // Predefined theme configurations to showcase
  const themesData = {
    cyberpunk: {
      bodyClass: 'theme-cyberpunk',
      badge: 'CYBERPUNK NEON',
      title: 'AI Vibe Engine 3.5',
      desc: '자연어로 표현한 모든 감성이 CSS 변수와 마이크로 애니메이션으로 코팅되어 화면에 생생하게 흐릅니다.',
      name: '안드레이 카파시',
      role: 'Lead AI Evangelist',
      avatar: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&q=80&w=400',
      code: `<!-- Cyberpunk Theme Coated -->
<div class="vibe-coated theme-cyberpunk">
  <div class="card-glow-bg"></div>
  <div class="card-badge">CYBERPUNK NEON</div>
  <h4>AI Vibe Engine 3.5</h4>
  <p>자연어로 표현한 모든 감성이...</p>
</div>`
    },
    glassmorphism: {
      bodyClass: 'theme-glassmorphism',
      badge: 'AURORA GLASS',
      title: 'Aurora Morphic UI',
      desc: '극도로 조율된 투명도와 35px 백드롭 필터가 오로라의 흐름과 만나 스크린 위에 서정적인 깊이감을 선사합니다.',
      name: '엘리자베스 스완',
      role: 'Principal UI Designer',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
      code: `<!-- Glassmorphism Theme Coated -->
<div class="vibe-coated theme-glassmorphism">
  <div class="card-glow-bg"></div>
  <div class="card-badge">AURORA GLASS</div>
  <h4>Aurora Morphic UI</h4>
  <p>극도로 조율된 투명도와...</p>
</div>`
    },
    'eco-minimal': {
      bodyClass: 'theme-eco-minimal',
      badge: 'FOREST MINIMAL',
      title: 'Organic Eco Space',
      desc: '녹색 잎사귀와 이슬 머금은 흙내음이 느껴지는 톤앤매너. 최소한의 디자인 요소를 배치해 시야의 평온함을 돕습니다.',
      name: '민준 리',
      role: 'Eco-system Architect',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
      code: `<!-- Eco Minimal Theme Coated -->
<div class="vibe-coated theme-eco-minimal">
  <div class="card-glow-bg"></div>
  <div class="card-badge">FOREST MINIMAL</div>
  <h4>Organic Eco Space</h4>
  <p>녹색 잎사귀와 이슬 머금은...</p>
</div>`
    },
    'dark-luxury': {
      bodyClass: 'theme-dark-luxury',
      badge: 'GOLD LUXURY',
      title: 'Elegance & Prestige',
      desc: '정제된 블랙 흑연 시트와 샴페인 골드 디테일. 장인 정신이 느껴지는 세리프 서체와 은은한 발광 레이어가 기품을 완성합니다.',
      name: '클라우스 폰 슈미트',
      role: 'Creative Director',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
      code: `<!-- Dark Luxury Theme Coated -->
<div class="vibe-coated theme-dark-luxury">
  <div class="card-glow-bg"></div>
  <div class="card-badge">GOLD LUXURY</div>
  <h4>Elegance & Prestige</h4>
  <p>정제된 블랙 흑연 시트와...</p>
</div>`
    },
    ghibli: {
      bodyClass: 'theme-ghibli',
      badge: 'GHIBLI CLASSIC',
      title: '언덕 위의 노란 우체통',
      desc: '햇살 가득한 풀밭과 산들바람이 불어오는 지브리 특유의 감성. 아날로그 잉크 펜선과 두툼한 2D 그림자 레이어로 포근한 동화 속 이야기를 연출합니다.',
      name: '토토로 아저씨',
      role: 'Forest Guardian',
      avatar: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&q=80&w=400',
      code: `<!-- Ghibli Classic Theme Coated -->
<div class="vibe-coated theme-ghibli">
  <div class="card-badge">GHIBLI CLASSIC</div>
  <h4>언덕 위의 노란 우체통</h4>
  <p>햇살 가득한 풀밭과...</p>
</div>`
    }
  };

  // Set default avatars & values on load
  designerAvatar.style.backgroundImage = `url('${themesData.cyberpunk.avatar}')`;

  // Change Theme function
  function applyTheme(themeKey, isCustom = false, customData = null) {
    // 1. Trigger scanning animation
    scanBar.classList.remove('scanning');
    void scanBar.offsetWidth; // Trigger reflow
    scanBar.classList.add('scanning');

    // 2. Perform style updates after a tiny delay matching the scanning line position
    setTimeout(() => {
      if (isCustom && customData) {
        // Remove all pre-defined theme classes to avoid overrides
        document.body.className = '';
        
        // Inject custom CSS variables
        document.documentElement.style.setProperty('--bg-primary', customData.bg);
        document.documentElement.style.setProperty('--accent-1', customData.accent1);
        document.documentElement.style.setProperty('--accent-2', customData.accent2);
        document.documentElement.style.setProperty('--border-color', customData.border);
        document.documentElement.style.setProperty('--card-bg', customData.cardBg);
        document.documentElement.style.setProperty('--card-blur', customData.cardBlur);
        document.documentElement.style.setProperty('--card-border', customData.cardBorder);
        document.documentElement.style.setProperty('--card-shadow', customData.cardShadow);
        document.documentElement.style.setProperty('--text-main', customData.textMain);
        document.documentElement.style.setProperty('--text-muted', customData.textMuted);
        document.documentElement.style.setProperty('--font-family-title', customData.fontTitle);

        // Update card text
        cardBadge.textContent = 'AI CUSTOM';
        cardTitle.textContent = customData.promptTitle;
        cardDesc.textContent = customData.promptDesc;
        designerName.textContent = 'AI Vibe Agent';
        designerRole.textContent = 'Real-time Generated';
        designerAvatar.style.backgroundImage = `url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400')`;

        // Update code output preview
        codeOutput.innerHTML = `<!-- AI Custom Vibe Coated -->
&lt;<span class="code-tag">div</span> <span class="code-attr">class</span>=<span class="code-val">"vibe-coated custom-vibe"</span>&gt;
  &lt;<span class="code-tag">h4</span>&gt;${customData.promptTitle}&lt;/<span class="code-tag">h4</span>&gt;
  &lt;<span class="code-tag">p</span>&gt;${customData.promptDesc.substring(0, 15)}...&lt;/<span class="code-tag">p</span>&gt;
&lt;/<span class="code-tag">div</span>&gt;`;

        // Remove active highlights from preset buttons
        vibeButtons.forEach(btn => btn.classList.remove('active'));
      } else {
        const theme = themesData[themeKey];
        if (!theme) return;

        // Reset document level custom styles
        document.documentElement.removeAttribute('style');

        // Apply theme class
        document.body.className = theme.bodyClass;

        // Update card text & avatar
        cardBadge.textContent = theme.badge;
        cardTitle.textContent = theme.title;
        cardDesc.textContent = theme.desc;
        designerName.textContent = theme.name;
        designerRole.textContent = theme.role;
        designerAvatar.style.backgroundImage = `url('${theme.avatar}')`;

        // Update code view
        // Escaping HTML characters for preview inside <code>
        const escapedCode = theme.code
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#039;");
        
        // Formatting with HTML classes manually to keep color syntax
        codeOutput.innerHTML = theme.code
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/vibe-coated cyberpunk-neon|vibe-coated theme-\w+/g, '<span class="code-val">"$&"</span>')
          .replace(/class=/g, '<span class="code-attr">class</span>=')
          .replace(/div/g, '<span class="code-tag">div</span>')
          .replace(/h4/g, '<span class="code-tag">h4</span>')
          .replace(/p/g, '<span class="code-tag">p</span>');
      }
    }, 250);
  }

  // Predefined Button Click Listeners
  vibeButtons.forEach(button => {
    button.addEventListener('click', () => {
      vibeButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      const vibe = button.dataset.vibe;
      applyTheme(vibe);
    });
  });

  // Hashing function to generate beautiful random-like colors from user text prompt
  function generateVibeFromText(text) {
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
      hash = text.charCodeAt(i) + ((hash << 5) - hash);
    }

    // Generate colors based on hash
    const h1 = Math.abs(hash % 360);
    const h2 = (h1 + 60 + Math.abs((hash >> 4) % 120)) % 360; // analogous or complementary
    
    // Choose appropriate values depending on prompt keywords
    let saturation = 85;
    let lightness = 55;
    let isDark = true;
    let cardBlur = '20px';
    let titleFont = "'Outfit', sans-serif";

    const lowerText = text.toLowerCase();
    
    if (lowerText.includes('소박') || lowerText.includes('미니멀') || lowerText.includes('조용한') || lowerText.includes('eco') || lowerText.includes('숲')) {
      saturation = 35; // Sage/muted tone
      lightness = 60;
    }
    if (lowerText.includes('지브리') || lowerText.includes('동화') || lowerText.includes('만화') || lowerText.includes('토토로')) {
      return {
        bg: '#fdfaf4',
        accent1: '#ffb900',
        accent2: '#38b000',
        border: 'rgba(108, 88, 76, 0.2)',
        cardBg: '#ffffff',
        cardBlur: '0px',
        cardBorder: '3px solid #4a3c31',
        cardShadow: '6px 6px 0px #4a3c31',
        textMain: '#3d2f26',
        textMuted: '#7f6a5b',
        fontTitle: "'Jua', sans-serif",
        promptTitle: 'Cozy Ghibli Story',
        promptDesc: `"${text}"에서 완성된 아기자기한 동화 레이아웃입니다. 아늑한 손그림 느낌이 코팅되었습니다.`
      };
    }
    if (lowerText.includes('럭셔리') || lowerText.includes('골드') || lowerText.includes('금빛') || lowerText.includes('명품')) {
      // Gold tones
      return {
        bg: '#080807',
        accent1: '#e5c07b',
        accent2: '#a8864a',
        border: 'rgba(229, 192, 123, 0.15)',
        cardBg: 'rgba(20, 18, 16, 0.7)',
        cardBlur: '30px',
        cardBorder: '1px solid rgba(229, 192, 123, 0.3)',
        cardShadow: '0 30px 60px rgba(0,0,0,0.8), 0 0 15px rgba(229, 192, 123, 0.05)',
        textMain: '#f7f0e6',
        textMuted: '#9e958a',
        fontTitle: "'Playfair Display', serif",
        promptTitle: 'Luxury Crafted Aura',
        promptDesc: `"${text}"에서 완성된 고유의 금빛 클래스입니다. 기품 있는 레이아웃이 적용되었습니다.`
      };
    }

    // Custom object format for style update
    const c1 = `hsl(${h1}, ${saturation}%, ${lightness}%)`;
    const c2 = `hsl(${h2}, ${saturation}%, ${lightness}%)`;
    
    return {
      bg: '#07080f',
      accent1: c1,
      accent2: c2,
      border: `rgba(${h1 % 2 === 0 ? '0, 242, 254' : '224, 0, 255'}, 0.15)`,
      cardBg: 'rgba(12, 17, 34, 0.65)',
      cardBlur: cardBlur,
      cardBorder: `1px solid ${c1}`,
      cardShadow: `0 20px 50px ${c1.replace(')', ', 0.15)')}`,
      textMain: '#ffffff',
      textMuted: '#8999b2',
      fontTitle: titleFont,
      promptTitle: 'AI Prompt Synthesized',
      promptDesc: `"${text}"에서 연상되는 컬러 톤(${h1}° & ${h2}°)과 조명 값을 추출하여 랜딩 페이지에 즉시 코팅했습니다.`
    };
  }

  // Custom AI Prompt Apply click listener
  btnCustomPrompt.addEventListener('click', () => {
    const text = promptInput.value.trim();
    if (!text) {
      alert('분위기를 입력해 주세요!');
      return;
    }
    
    const customVibeData = generateVibeFromText(text);
    applyTheme(null, true, customVibeData);
  });

  // Allow enter key inside prompt input
  promptInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      btnCustomPrompt.click();
    }
  });

  // Mouse move parallax glow effect
  document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    
    // Shift glow elements slightly depending on mouse coordinate
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    
    const percentX = (mouseX / windowWidth) - 0.5;
    const percentY = (mouseY / windowHeight) - 0.5;

    mainGlow1.style.transform = `translate(${percentX * 40}px, ${percentY * 40}px)`;
    mainGlow2.style.transform = `translate(${percentX * -40}px, ${percentY * -40}px)`;
  });
});
