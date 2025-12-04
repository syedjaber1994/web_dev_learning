export function setupName(element: HTMLButtonElement) {
  let name = "name"
  const setName = (givenName: string) => {
    name = givenName;
    element.innerHTML = `Name given is ${name}`;
  }
  element.addEventListener('click', () => setName(name));
  setName("name")
}
