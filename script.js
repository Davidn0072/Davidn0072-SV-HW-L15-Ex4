fetch('https://jsonplaceholder.typicode.com/users')
  .then(response => {
    if (!response.ok) {
      throw new Error('ERROR : ' + response.status);
    }
    return response.json();
  })
  .then(data => {
    console.log( data);
    document.getElementById("main-div").innerHTML = data.map(data => `<p>${data.name} — ${data.address.city}</p>`).join('');
  })
  .catch(error => {
    console.error('ERR:', error);
  });