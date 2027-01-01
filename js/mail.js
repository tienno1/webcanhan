// EmailJS Contact Form Handler — Clean, null-safe & unified with SiteUI
(function () {
  const PUBLIC_KEY = 'X0dHr4HpO2r71CjtJ';
  const SERVICE_ID = 'service_piwyyzm';
  const TEMPLATE_ID = 'template_t6ikeuu';

  if (typeof emailjs !== 'undefined') {
    emailjs.init({ publicKey: PUBLIC_KEY });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const submitBtn = document.getElementById('contactSubmitBtn') || form.querySelector('button[type="submit"]');
    const feedback = document.getElementById('formFeedback');

    const showFeedback = (message, isError) => {
      if (feedback) {
        feedback.setAttribute('role', isError ? 'alert' : 'status');
        feedback.textContent = message;
        feedback.className = `rounded-xl p-4 text-sm font-medium border ${
          isError
            ? 'bg-[#ff5c77]/10 border-[#ff5c77]/40 text-[#ffb3c0]'
            : 'bg-[#ccff00]/10 border-[#ccff00]/40 text-[#e4ff80]'
        }`;
      }
      if (window.SiteUI) {
        window.SiteUI.showToast(message, isError ? 'error' : 'success');
      }
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const nameVal = (form.querySelector('#name')?.value || '').trim();
      const emailVal = (form.querySelector('#email')?.value || '').trim();
      const msgVal = (form.querySelector('#message')?.value || '').trim();

      if (!nameVal || !emailVal || !msgVal) {
        showFeedback('Vui lòng điền đầy đủ Họ tên, Email và Nội dung lời nhắn.', true);
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        showFeedback('Địa chỉ email chưa hợp lệ. Vui lòng kiểm tra lại.', true);
        return;
      }

      if (typeof emailjs === 'undefined') {
        showFeedback('Dịch vụ gửi email tạm thời chưa sẵn sàng. Bạn có thể gửi trực tiếp đến Phamviettien0329@gmail.com.', true);
        return;
      }

      const originalHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Đang gửi...</span><i class="fa-solid fa-spinner fa-spin text-xs" aria-hidden="true"></i>';
      }

      emailjs
        .sendForm(SERVICE_ID, TEMPLATE_ID, form)
        .then(() => {
          showFeedback('Lời nhắn của bạn đã được gửi thành công! Tôi sẽ phản hồi sớm nhất.', false);
          form.reset();
        })
        .catch((error) => {
          let detail = 'Không thể gửi email lúc này. Vui lòng thử lại hoặc gửi trực tiếp qua Phamviettien0329@gmail.com.';
          if (error && error.text) {
            detail = `Gửi thất bại: ${error.text}`;
          }
          showFeedback(detail, true);
        })
        .finally(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalHtml;
          }
        });
    });
  });
})();