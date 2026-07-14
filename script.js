window.addEventListener('load', function() {
    const milisegundosEspera = 2000; 

    setTimeout(() => {
        const loader = document.getElementById('pantallam');
        loader.style.opacity = '0';
        
        setTimeout(() => {
            loader.style.display = 'none'; 
        }, 500); 

    }, milisegundosEspera);
});