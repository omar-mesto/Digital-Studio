<template>
  <nav class="navbar">
    <h1 class="logo">Digital Studio</h1>
    <ul>
      <li><a href="#work">Work</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
</template>

<style scoped lang="scss">
.navbar {
  position: fixed;
  top: 0;
  width: 100%;
  padding: 1rem 3rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 100;
  backdrop-filter: blur(10px);

  .logo {
    font-weight: 700;
    font-size: 1.5rem;
    color: white;
  }

  ul {
    display: flex;
    gap: 2rem;
    list-style: none;

    a {
      color: #fff;
      text-decoration: none;
      font-weight: 500;
      transition: color 0.3s;
      &:hover { color: #9f5ef7; }
    }
  }
}
</style>
