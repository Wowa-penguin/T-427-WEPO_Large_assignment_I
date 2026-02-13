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
      // todo:
    }
    raise(level) {
      // todo:
    }
    attrs(attributeName, attributeValue) {
      // todo:
    }
    val(value) {
      // todo:
    }
  }
  global.fritos = function (selector) {
    return new Fritos(selector);
  };
})(window);
