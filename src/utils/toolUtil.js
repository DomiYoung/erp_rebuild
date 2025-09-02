/**
 * 防抖函数
 * @param {*} fn 
 * @param {*} wait 
 */
export function debounce(fn, wait) {
    var timer = null;
    return function () {
        var context = this
        var args = arguments
        if (timer) {
            clearTimeout(timer);
            timer = null;
        }
        timer = setTimeout(function () {
            fn.apply(context, args)
        }, wait)
    }
  }

  /**
 * @description: 节流函数：规定一个单位时间，在这个单位时间内，只能有一次触发事件的回调函数执行
 * @param {Function} fn 要执行的函数
 * @param {Number} gapTime  单位时间
 * @param {*} ...arr 传递给fn的参数
 */
export function throttle(fn, gapTime, ...arr) {
    let last = 0; // 上次执行时间 第一次马上执行
    return () => {
      let nowTime = Date.now(); // 当前时间
      // 当前时间-上次执行的时间是否超过间隔时间 就执行回调
      if (nowTime - last > gapTime) {
        fn(...arr); // ...arr为fn的参数
        last = nowTime; // 重置上次执行时间为当前时间 方便下次执行
      }
    };
  }
