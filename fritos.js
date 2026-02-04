((global) => {
  class Fritos {
    constructor(selector) {
      this.elements = document.querySelectorAll(selector);
    }
    hide() {
      this.elements.forEach((element) => {
        element.style.display = "none";
      });
      return this;
    }
    show() {
      this.elements.forEach((element) => {
        element.style.display = "";
      });
      return this;
    }
    parent(arg) {
      const return_arr = [];
      if (arg) {
        this.elements.forEach((element) => {
          console.log(element.closest(arg));
        });
      } else {
        this.elements.forEach((element) => {
          console.log(element.parentNode);
        });
      }
      return return_arr;
    }
    ancestor(arg) {
      return_arr = [];
      if (arg) {
        this.elements.forEach((element) => {
          return_arr.push(element.closest(arg));
        });
      } else {
        this.elements.forEach((element) => {
          return_arr.push(element.parentNode);
        });
      }
      return return_arr;
    }
  }
  global.fritos = function (selector) {
    return new Fritos(selector);
  };
})(window);
