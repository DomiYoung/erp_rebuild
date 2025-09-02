const tooltip = {
  bind(el, binding, vnode) {
    el.style.display = 'inline-block';
    el.style.overflow = 'hidden';
    el.style.textOverflow = 'ellipsis';
    el.style.whiteSpace = 'nowrap';
  },
  componentUpdated(el, binding) {
    
  },
  inserted(el, binding, vnode) {
    const currentStyle = window.getComputedStyle(el, '');
    const textWrapper = document.createElement('span');
    textWrapper.style.fontSize = currentStyle.fontSize;
    textWrapper.style.fontWeight = currentStyle.fontWeight;
    textWrapper.style.fontFamily = currentStyle.fontFamily;
    document.body.appendChild(textWrapper);
    textWrapper.innerHTML = el.innerText;
    
    if(textWrapper.offsetWidth > el.offsetWidth) {
      el.onmouseenter = e => {
        const tooltipDom = document.createElement('div');
        tooltipDom.style.cssText = `
          display: inline-block;
          max-width: 400px;
	        max-height: 400px;
          position: absolute;
	        top: ${e.clientY + 5}px;
          left: ${e.clientX}px;
          padding: 10px;
          overflow: auto;
          font-size: 14px;
	        color: #fff;
	        background: rgba(0, 0 , 0, .6);
	        border-radius: 5px;
	        z-index: 19999
	      `;
        tooltipDom.setAttribute('id', 'my-tooltip');
        document.body.appendChild(tooltipDom);
	      // 浮层中的文字
	      document.getElementById('my-tooltip').innerHTML = el.innerText;
      }
      el.onmouseleave = () => {
	      const tooltipDom = document.getElementById('my-tooltip');
	      tooltipDom && document.body.removeChild(tooltipDom);
	    }
      document.body.removeChild(textWrapper);
    }
  },
  unbind(el) {
    const tooltipDom = document.getElementById('my-tooltip');
	  tooltipDom && document.body.removeChild(tooltipDom);
  }
}

export default tooltip;
