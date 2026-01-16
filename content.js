const hideShorts = () => {
  
  const selectors = [
    "ytd-rich-section-renderer", 
    "ytd-reel-shelf-renderer",
    "ytd-video-renderer [title='Shorts']", 
    "a[title='Shorts']", 
    "ytd-guide-entry-renderer:has(a[title='Shorts'])", 
  ];

  selectors.forEach((selector) => {
    const elements = document.querySelectorAll(selector);
    elements.forEach((el) => {
      if (el.innerText.includes("Shorts") || el.innerHTML.includes("Shorts")) {
        el.style.display = "none";
      }
    });
  });
};

hideShorts();

const observer = new MutationObserver(hideShorts);
observer.observe(document.body, { childList: true, subtree: true });
