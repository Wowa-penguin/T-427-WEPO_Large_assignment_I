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
    parent(selector) {
      const parentArr = [];
      this.elements.forEach((element) => {
        parentArr.push(element.parentElement);
      });
      if (selector) {
        const return_arr = parentArr.filter((element) =>
          element.matches(selector),
        );
        this.elements = return_arr;
      } else {
        this.elements = parentArr;
      }
      return this;
    }
    ancestor(selector) {
      // todo: make selector work
      const elementsObject = {};
      const tempElementsArray = [];
      let count = 1;

      this.elements.forEach((element) => {
        let current = element.parentElement;
        while (current != null) {
          tempElementsArray.push(current);
          current = current.parentElement;
        }
        elementsObject[`element${count}`] = [...tempElementsArray];
        count += 1;
        tempElementsArray.length = 0;
      });

      const objKeys = Object.keys(elementsObject);
      let validElementFound = false;

      for (const element of elementsObject[objKeys[0]]) {
        for (let i = 1; i < objKeys.length; i++) {
          if (elementsObject[objKeys[i]].includes(element)) {
            validElementFound = true;
          } else {
            validElementFound = false;
            break;
          }
        }
        if (validElementFound) {
          this.elements = [element];
          break;
        }
      }
      return this;
    }
  }
  global.fritos = function (selector) {
    return new Fritos(selector);
  };
})(window);
