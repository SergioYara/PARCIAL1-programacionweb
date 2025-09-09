function showSearch() {
    const inputValue = document.getElementById("searchInput").value.trim();
    if (inputValue) {
      alert("Buscaste: " + inputValue);
    } else {
      alert("NO has escrito nada.");
    }
  }
