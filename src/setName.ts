export function setupName(element: HTMLButtonElement, nameInput:HTMLInputElement) {

  const setName = (givenName: string) => {
    element.innerHTML = `Name given is ${givenName}`;
  }
  element.addEventListener('click', () => {
    setName(nameInput.value);
  });
  setName(nameInput.value)
}
