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
    animate(styleProps, animation) {
      let styleElement = document.head.querySelector("style");
      if (!styleElement) {
        styleElement = document.createElement("style");
      }
      // * not the best fix
      const nameNum = Math.round(Math.random() * 10000);

      styleElement.innerHTML += `@keyframes fritosAnimation${nameNum} {\n`;
      styleElement.innerHTML += "100% {";
      for (const [key, value] of Object.entries(styleProps)) {
        styleElement.innerHTML += `${key}: ${value}; `;
      }
      styleElement.innerHTML += "}\n}\n";

      styleElement.innerHTML += `.fritosAnimate${nameNum} {\n animation-name: fritosAnimation${nameNum};\n`;

      for (const [key, value] of Object.entries(animation)) {
        switch (key) {
          case "duration":
            styleElement.innerHTML += `animation-duration: ${value}ms;\n`;
            break;
          case "delay":
            styleElement.innerHTML += `animation-delay: ${value};\n`;
            break;
          case "easing":
            styleElement.innerHTML += `animation-timing-function: ${value};\n`;
            break;
          case "iterationCount":
            styleElement.innerHTML += `animation-iteration-count: ${value};\n`;
            break;
          case "fillMode":
            styleElement.innerHTML += `animation-fill-mode: ${value};\n`;
            break;
          default:
            break;
        }
      }

      styleElement.innerHTML += "}";
      document.head.appendChild(styleElement);

      this.elements.forEach((element) => {
        element.classList.add(`fritosAnimate${nameNum}`);
      });
      return this;
    }
    find(selector) {
      const childArr = [];
      this.elements.forEach((element) => {
        const childELements = element.querySelectorAll(selector);
        if (childELements) {
          childArr.push(...childELements);
        }
      });
      this.elements = childArr;

      return this;
    }
    onEvent(eventType, eventFunction) {
      this.elements.forEach((element) => {
        element.addEventListener(eventType, eventFunction);
      });
      return this;
    }
    remoteCall(url, request) {
      const controller = new AbortController();
      const timeoutId = request.timeout
        ? setTimeout(() => controller.abort(), request.timeout)
        : null;

      fetch(url, {
        method: request.method,
        headers: request.headers,
        body: request.body,
      })
        .then(async (response) => {
          if (timeoutId) clearTimeout(timeoutId);

          if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
          }

          let data;
          try {
            data = await response.json();
          } catch {
            data = await response.text();
          }

          if (typeof request.onSuccess === "function") {
            request.onSuccess(data);
          }
        })
        .catch((error) => {
          if (typeof request.onError === "function") {
            request.onError(error);
          }
        });
    }
    validation(properties) {
      // todo:
    }
    prune() {
      this.elements.forEach((element) => {
        let parent = element.parentElement;
        parent.replaceWith(element);
      });
    }
    /*
     

      function swapElements(obj1, obj2) {
          Create a temporary marker element and insert it where obj1 is
        var temp = document.createElement("div");
        obj1.parentNode.insertBefore(temp, obj1);

           Move obj1 to right before obj2
        obj2.parentNode.insertBefore(obj1, obj2);

           Move obj2 to right before where obj1 used to be (the temp marker)
        temp.parentNode.insertBefore(obj2, temp);

           Remove the temporary marker node
        temp.parentNode.removeChild(temp);
      } 
    */

    raise(level) {
      let desiredLevel = level;
      if (!level) desiredLevel = 1;

      this.elements.forEach((element) => {
        for (let i = 0; i < desiredLevel; i++) {
          let parent = element.parentNode;
          let tempElement = document.createElement("div");
          element.parentNode.insertBefore(tempElement, element);
          parent.parentNode.insertBefore(element, parent);
          tempElement.remove();
        }
      });
      return this;
    }
    attrs(attributeName, attributeValue) {
      this.elements.forEach((element) => {
        try {
          element.attributes[attributeName].nodeValue = attributeValue;
        } catch {
          element.setAttribute(attributeName, attributeValue);
        }
      });
    }
    val(value) {
      if (!value) {
        return this.elements[0].innerHTML;
      } else {
        this.elements.forEach((element) => {
          element.innerHTML = value;
        });
      }
    }
  }
  global.fritos = function (selector) {
    return new Fritos(selector);
  };
})(window);
