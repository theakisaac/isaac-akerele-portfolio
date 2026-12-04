
function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
  const startPosition = window.scrollY;
  const duration = 1800;
  let startTime = null;

  // Controls how the scrolling speeds up and slows down
  const easeInOutCubic = (progress) => {
    return progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;
  };

  const animateScroll = (currentTime) => {
    if (startTime === null) {
      startTime = currentTime;
    }

    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easeInOutCubic(progress);

    const newPosition = startPosition * (1 - easedProgress);

    window.scrollTo({
      top: newPosition,
      behavior: "instant",
    });

    if (progress < 1) {
      requestAnimationFrame(animateScroll);
    }
  };

  requestAnimationFrame(animateScroll);
};


  return (
    <footer className="border-t border-muted/20 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">

        {/* Copyright */}
        <p className="text-sm text-muted">
          © {currentYear} Isaac Akerele. All rights reserved.
        </p>

        {/* Footer Message */}
        <p className="text-sm text-muted">
          Designed and built for you.
        </p>

        {/* Back to Top */}
        <a
  href="#home"
  onClick={(event) => {
    event.preventDefault();
    scrollToTop();
  }}
>
  Back to top ↑
</a>

      </div>
    </footer>
  );
}

export default Footer;
