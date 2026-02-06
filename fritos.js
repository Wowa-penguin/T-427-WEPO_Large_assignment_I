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
        count++;
        tempElementsArray.length = 0;
      });

      const objKeys = Object.keys(elementsObject);
      let validElementFound = false;
      let validCount = 0;
      let validElement;

      if (selector) {
        for (let i = 0; i < objKeys.length; i++) {
          for (const element of elementsObject[objKeys[i]]) {
            if (element.parentElement) {
              if (element.parentElement.localName === selector) {
                validCount++;
                validElement = element;
              }
            }
          }
        }
        if (validCount === objKeys.length) {
          this.elements = [validElement];
        }
      } else {
        for (const element of elementsObject[objKeys[0]]) {
          for (let i = 1; i < objKeys.length; i++) {
            if (elementsObject[objKeys[i]].includes(element)) {
              validElementFound = true;
            } else {
              validElementFound = false;
              break;
            }
            if (validElementFound) {
              this.elements = [element];
              break;
            }
          }
        }
      }

      return this;
    }
    animate(selector) {
      // todo: Dæmi 6
    }
    ﬁnd(selector) {
      // todo: Dæmi 7
    }
    onEvent(eventType, eventFunction) {
      // todo: Dæmi 8
    }
  }
  global.fritos = function (selector) {
    return new Fritos(selector);
  };
})(window);
