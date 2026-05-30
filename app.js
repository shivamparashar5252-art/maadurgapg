/*
  Maa Durga Boys PG - Interactive JavaScript Logic
  Handles dark mode, modals, dynamic food menu, accordion, and mock inquiries.
*/

document.addEventListener('DOMContentLoaded', () => {
  // --- Navigation & Scroll Effects ---
  const header = document.querySelector('header');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  const menuBtn = document.querySelector('.menu-btn');
  const navMenu = document.querySelector('.nav-menu');

  // Handle sticky header & active nav link on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll Spy active navigation state
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 120)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Mobile navigation toggle
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = menuBtn.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
      }
    });
  }

  // Close mobile menu on click of nav items
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      const icon = menuBtn?.querySelector('i');
      if (icon) {
        icon.className = 'fa-solid fa-bars';
      }
    });
  });


  // --- Dark / Light Mode ---
  const themeToggle = document.getElementById('theme-toggle');
  
  // Check for saved theme preference, otherwise use system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    document.body.classList.add('dark');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      const isDark = document.body.classList.contains('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      showToast(`Switched to ${isDark ? 'Dark' : 'Light'} Mode`, 'info');
    });
  }


  // --- Weekly Food Menu Switcher ---
  const menuDays = {
    monday: {
      breakfast: { title: "Aloo Paratha & Curd", items: "Fresh hot aloo parathas, curd, butter, and hot ginger tea." },
      lunch: { title: "Dal Makhani & Rice", items: "Slow-cooked dal makhani, steamed basmati rice, roti, and green salad." },
      snacks: { title: "Samosa & Tea", items: "Crispy samosas served with sweet & sour chutney and hot tea." },
      dinner: { title: "Paneer Butter Masala", items: "Paneer butter masala, tandoori roti, mixed veg subzi, and dessert." }
    },
    tuesday: {
      breakfast: { title: "Poha & Sprouts", items: "Light & healthy indori poha garnished with sev, boiled sprouts, tea." },
      lunch: { title: "Rajma Chawal", items: "Punjabi style home-cooked rajma, rice, chapati, papad, and raita." },
      snacks: { title: "Veg Sandwich & Coffee", items: "Grilled vegetable sandwich, potato chips, and hot filter coffee." },
      dinner: { title: "Aloo Gobhi & Yellow Dal", items: "Aloo gobhi ki subzi, yellow dal fry, chapati, rice, and kheer." }
    },
    wednesday: {
      breakfast: { title: "Idli Sambar & Chutney", items: "Soft steamed idlis, hot vegetable sambar, coconut chutney, tea." },
      lunch: { title: "Kadi Chawal", items: "Tangy punjabi kadi pakora with steamed rice, seasonal dry veg, chapati." },
      snacks: { title: "Mix Pakora & Tea", items: "Assorted onion and potato pakoras served with tea." },
      dinner: { title: "Mix Veg & Dal Tadka", items: "Seasonal mixed vegetables, dal tadka, chapati, salad, and sweet gulab jamun." }
    },
    thursday: {
      breakfast: { title: "Onion Uttapam", items: "Savory rice pancakes topped with onions & tomatoes, coconut chutney, tea." },
      lunch: { title: "Chole Bhature", items: "Spiced chickpeas served with fluffy hot bhature, pickles, and lassi." },
      snacks: { title: "Bread Pakora & Tea", items: "Spiced potato stuffed bread pakoras, green chutney, tea." },
      dinner: { title: "Soya Chaap Masala", items: "Delicious soya chaap curry, butter roti, jeera rice, salad." }
    },
    friday: {
      breakfast: { title: "Chowmein / Pasta", items: "Stir-fried street style noodles or vegetable pasta, tea." },
      lunch: { title: "Black Chana & Puri", items: "Dry kala chana, hot fluffy puris, halwa, and green salad." },
      snacks: { title: "Aloo Tikki & Tea", items: "Crispy potato patties topped with tamarind and coriander chutneys, tea." },
      dinner: { title: "Matar Paneer & Puri", items: "Matar paneer, kashmiri pulao, chapati, curd, and custard." }
    },
    saturday: {
      breakfast: { title: "Methi Paratha", items: "Healthy methi paratha, fresh butter, pickle, and hot tea." },
      lunch: { title: "Egg Curry / Mushroom", items: "Homestyle egg curry (or mushroom masala for veg option), rice, roti." },
      snacks: { title: "French Fries & Coffee", items: "Crispy salted french fries served with ketchup and hot coffee." },
      dinner: { title: "Special Veg Biryani", items: "Aromatic vegetable biryani served with raita, salan, and ice cream." }
    },
    sunday: {
      breakfast: { title: "Chole Poori", items: "Spicy chole curry served with hot fluffy pooris, pickle, and tea." },
      lunch: { title: "Special Kadai Paneer", items: "Kadai paneer, butter naan, jeera rice, bundi raita, salad, sweet." },
      snacks: { title: "Bhelpuri & Tea", items: "Light & savory puffed rice bhelpuri mix, tea." },
      dinner: { title: "Aloo Jeera & Khichdi", items: "Light comfort food: aloo jeera, dal khichdi, curd, papad (easy on Sundays)." }
    }
  };

  const dayButtons = document.querySelectorAll('.menu-day-btn');
  const mealGrid = document.querySelector('.menu-meals-grid');

  if (dayButtons.length > 0 && mealGrid) {
    dayButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        // Toggle active button
        dayButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update meals
        const day = btn.getAttribute('data-day');
        const dayMenu = menuDays[day];

        // Animate content refresh
        mealGrid.style.opacity = '0';
        setTimeout(() => {
          document.getElementById('b-title').textContent = dayMenu.breakfast.title;
          document.getElementById('b-desc').textContent = dayMenu.breakfast.items;

          document.getElementById('l-title').textContent = dayMenu.lunch.title;
          document.getElementById('l-desc').textContent = dayMenu.lunch.items;

          document.getElementById('s-title').textContent = dayMenu.snacks.title;
          document.getElementById('s-desc').textContent = dayMenu.snacks.items;

          document.getElementById('d-title').textContent = dayMenu.dinner.title;
          document.getElementById('d-desc').textContent = dayMenu.dinner.items;

          mealGrid.style.opacity = '1';
        }, 200);
      });
    });
    
    // Proactively highlight today's actual day
    const daysOfWeek = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const currentDayName = daysOfWeek[new Date().getDay()];
    const todayBtn = document.querySelector(`.menu-day-btn[data-day="${currentDayName}"]`);
    if (todayBtn) {
      todayBtn.click();
    }
  }


  // --- Accordion Logic (Rules & Regulations) ---
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const parent = header.parentElement;
      const isActive = parent.classList.contains('active');
      
      // Close all accordions
      document.querySelectorAll('.accordion-item').forEach(item => {
        item.classList.remove('active');
      });

      // If it wasn't active, open it
      if (!isActive) {
        parent.classList.add('active');
      }
    });
  });


  // --- Modal Logic (Booking / Inquiry) ---
  const modal = document.getElementById('booking-modal');
  const openModalBtns = document.querySelectorAll('.open-booking');
  const closeModalBtns = document.querySelectorAll('.modal-close');
  const roomSelect = document.getElementById('inquiry-room-type');

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';

      // Auto-select room type if booking clicked from a specific card
      const requestedRoomType = btn.getAttribute('data-room');
      if (requestedRoomType && roomSelect) {
        roomSelect.value = requestedRoomType;
      }
    });
  });

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  };

  closeModalBtns.forEach(btn => {
    btn.addEventListener('click', closeModal);
  });

  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });


  // --- Inquiries Forms Handler (Mock Submissions) ---
  const inquiryForm = document.getElementById('inquiry-form');
  const contactForm = document.getElementById('contact-form');

  const handleFormSubmit = (e, successMessage) => {
    e.preventDefault();
    const form = e.target;
    
    // Form verification/validation
    let isValid = true;
    const inputs = form.querySelectorAll('[required]');
    inputs.forEach(input => {
      if (!input.value.trim()) {
        isValid = false;
        input.style.borderColor = 'red';
      } else {
        input.style.borderColor = '';
      }
    });

    if (!isValid) {
      showToast('Please fill out all required fields.', 'error');
      return;
    }

    // Success response
    showToast(successMessage, 'success');
    form.reset();
    if (form.closest('.modal')) {
      closeModal();
    }
  };

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      const selectedRoom = roomSelect ? roomSelect.options[roomSelect.selectedIndex].text : 'Room';
      handleFormSubmit(e, `Inquiry sent! We will contact you soon regarding ${selectedRoom}.`);
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      handleFormSubmit(e, 'Message sent successfully! We will get back to you shortly.');
    });
  }


  // --- Custom Alert Toast Notification ---
  function showToast(message, type = 'success') {
    // Create toast container if not exists
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let iconClass = 'fa-circle-check';
    if (type === 'error') iconClass = 'fa-circle-exclamation';
    if (type === 'info') iconClass = 'fa-circle-info';

    toast.innerHTML = `
      <i class="fa-solid ${iconClass}" style="color: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#3B82F6'}"></i>
      <span class="toast-message">${message}</span>
    `;

    container.appendChild(toast);

    // Auto-remove toast after 4 seconds
    setTimeout(() => {
      toast.style.animation = 'slideInRight 0.3s ease reverse forwards';
      toast.style.opacity = '0';
      setTimeout(() => {
        toast.remove();
        if (container.children.length === 0) {
          container.remove();
        }
      }, 300);
    }, 4000);
  }
});
