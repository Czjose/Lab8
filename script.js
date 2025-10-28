// Elementos del DOM
const operationSelect = document.getElementById('operation');
const resultDiv = document.getElementById('result');
const resultText = document.getElementById('result-text');

// Formularios
const sumaForm = document.getElementById('suma-form');
const cuadradoForm = document.getElementById('cuadrado-form');
const promedioForm = document.getElementById('promedio-form');
const conversionForm = document.getElementById('conversion-form');
const comparacionForm = document.getElementById('comparacion-form');

// Botones
const btnSuma = document.getElementById('btn-suma');
const btnCuadrado = document.getElementById('btn-cuadrado');
const btnPromedio = document.getElementById('btn-promedio');
const btnConversion = document.getElementById('btn-conversion');
const btnComparacion = document.getElementById('btn-comparacion');

// Manejar cambio de operación
operationSelect.addEventListener('change', function() {
    // Limpiar todos los formularios
    limpiarFormularios();
    
    // Ocultar resultado
    resultDiv.classList.remove('show');
    
    // Mostrar el formulario seleccionado
    const selectedOperation = this.value;
    if (selectedOperation === 'suma') {
        sumaForm.classList.add('active');
    } else if (selectedOperation === 'cuadrado') {
        cuadradoForm.classList.add('active');
    } else if (selectedOperation === 'promedio') {
        promedioForm.classList.add('active');
    } else if (selectedOperation === 'conversion') {
        conversionForm.classList.add('active');
    } else if (selectedOperation === 'comparacion') {
        comparacionForm.classList.add('active');
    }
});

// Función para limpiar todos los formularios
function limpiarFormularios() {
    // Ocultar todos los formularios
    sumaForm.classList.remove('active');
    cuadradoForm.classList.remove('active');
    promedioForm.classList.remove('active');
    conversionForm.classList.remove('active');
    comparacionForm.classList.remove('active');
    
    // Limpiar todos los campos de entrada
    const inputs = document.querySelectorAll('input[type="number"], input[type="text"]');
    inputs.forEach(input => {
        input.value = '';
    });
    
    // Ocultar todos los mensajes de error
    const errors = document.querySelectorAll('.error');
    errors.forEach(error => {
        error.classList.remove('show');
    });
}

// Función para validar número (con opción para permitir negativos)
function validarNumero(valor, permitirNegativos = false) {
    // Verificar que sea un número válido
    const regex = permitirNegativos ? /^-?[0-9]+(\.[0-9]+)?$/ : /^[0-9]+(\.[0-9]+)?$/;
    return regex.test(valor) && (permitirNegativos || parseFloat(valor) >= 0);
}

// Función para mostrar error
function mostrarError(elementoId, mostrar) {
    const errorElement = document.getElementById(elementoId);
    if (mostrar) {
        errorElement.classList.add('show');
    } else {
        errorElement.classList.remove('show');
    }
}

// Función para mostrar resultado
function mostrarResultado(mensaje) {
    resultText.textContent = mensaje;
    resultDiv.classList.add('show');
}

// Función para prevenir entrada de caracteres no numéricos
function prevenirCaracteresNoNumericos(event, permitirNegativos = false) {
    // Permitir teclas de control (backspace, delete, tab, etc.)
    if (event.ctrlKey || event.altKey || 
        [8, 9, 13, 27, 46].includes(event.keyCode) || 
        (event.keyCode >= 35 && event.keyCode <= 40)) {
        return;
    }
    
    // Permitir punto decimal solo si aún no hay uno
    if (event.key === '.' && event.target.value.indexOf('.') === -1) {
        return;
    }
    
    // Permitir el signo negativo si se permite negativos y es el primer carácter
    if (permitirNegativos && event.key === '-' && event.target.value === '') {
        return;
    }
    
    // Solo permitir números
    if (!/[0-9]/.test(event.key)) {
        event.preventDefault();
    }
}

// Aplicar validación de entrada a todos los campos numéricos
document.querySelectorAll('input[type="number"]').forEach(input => {
    // Determinar si permite negativos basado en el formulario
    let permitirNegativos = false;
    if (input.closest('#cuadrado-form') || input.closest('#comparacion-form')) {
        permitirNegativos = true;
    }
    
    input.addEventListener('keypress', function(event) {
        prevenirCaracteresNoNumericos(event, permitirNegativos);
    });
});

// Función para ejecutar operación con Enter
function configurarEnterParaOperacion(inputs, boton) {
    inputs.forEach(input => {
        input.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                event.preventDefault();
                boton.click();
            }
        });
    });
}

// Manejar Suma de tres valores
btnSuma.addEventListener('click', function() {
    const num1 = document.getElementById('num1').value;
    const num2 = document.getElementById('num2').value;
    const num3 = document.getElementById('num3').value;
    
    let hayError = false;
    
    // Validaciones (no negativos)
    if (!validarNumero(num1, false)) {
        mostrarError('error-num1', true);
        hayError = true;
    } else {
        mostrarError('error-num1', false);
    }
    
    if (!validarNumero(num2, false)) {
        mostrarError('error-num2', true);
        hayError = true;
    } else {
        mostrarError('error-num2', false);
    }
    
    if (!validarNumero(num3, false)) {
        mostrarError('error-num3', true);
        hayError = true;
    } else {
        mostrarError('error-num3', false);
    }
    
    if (hayError) return;
    
    // Calcular suma
    const suma = parseFloat(num1) + parseFloat(num2) + parseFloat(num3);
    mostrarResultado(`La suma de los valores ingresados es: ${suma}`);
});

// Configurar Enter para suma
const inputsSuma = [
    document.getElementById('num1'),
    document.getElementById('num2'),
    document.getElementById('num3')
];
configurarEnterParaOperacion(inputsSuma, btnSuma);

// Manejar Cuadrado de un número
btnCuadrado.addEventListener('click', function() {
    const num = document.getElementById('num-cuadrado').value;
    
    // Validación (permite negativos)
    if (!validarNumero(num, true)) {
        mostrarError('error-cuadrado', true);
        return;
    } else {
        mostrarError('error-cuadrado', false);
    }
    
    // Calcular cuadrado
    const cuadrado = parseFloat(num) * parseFloat(num);
    mostrarResultado(`El cuadrado de ${num} es: ${cuadrado}`);
});

// Configurar Enter para cuadrado
const inputCuadrado = [document.getElementById('num-cuadrado')];
configurarEnterParaOperacion(inputCuadrado, btnCuadrado);

// Manejar Promedio de calificaciones
btnPromedio.addEventListener('click', function() {
    const nombre = document.getElementById('nombre').value;
    const calif1 = document.getElementById('calif1').value;
    const calif2 = document.getElementById('calif2').value;
    const calif3 = document.getElementById('calif3').value;
    
    let hayError = false;
    
    // Validaciones (no negativos y rango 0-20)
    if (!nombre.trim()) {
        mostrarError('error-nombre', true);
        hayError = true;
    } else {
        mostrarError('error-nombre', false);
    }
    
    if (!validarNumero(calif1, false) || parseFloat(calif1) > 20) {
        mostrarError('error-calif1', true);
        hayError = true;
    } else {
        mostrarError('error-calif1', false);
    }
    
    if (!validarNumero(calif2, false) || parseFloat(calif2) > 20) {
        mostrarError('error-calif2', true);
        hayError = true;
    } else {
        mostrarError('error-calif2', false);
    }
    
    if (!validarNumero(calif3, false) || parseFloat(calif3) > 20) {
        mostrarError('error-calif3', true);
        hayError = true;
    } else {
        mostrarError('error-calif3', false);
    }
    
    if (hayError) return;
    
    // Calcular promedio
    const promedio = (parseFloat(calif1) + parseFloat(calif2) + parseFloat(calif3)) / 3;
    mostrarResultado(`El promedio de ${nombre} es: ${promedio.toFixed(2)} puntos`);
});

// Configurar Enter para promedio
const inputsPromedio = [
    document.getElementById('nombre'),
    document.getElementById('calif1'),
    document.getElementById('calif2'),
    document.getElementById('calif3')
];
configurarEnterParaOperacion(inputsPromedio, btnPromedio);

// Manejar Conversión de unidades
btnConversion.addEventListener('click', function() {
    const metros = document.getElementById('metros').value;
    
    // Validación (no negativos)
    if (!validarNumero(metros, false)) {
        mostrarError('error-metros', true);
        return;
    } else {
        mostrarError('error-metros', false);
    }
    
    // Realizar conversiones
    const centimetros = parseFloat(metros) * 100;
    const kilometros = parseFloat(metros) / 1000;
    
    // Formatear números con separadores de miles
    const metrosFormateados = parseFloat(metros).toLocaleString('es-ES');
    const centimetrosFormateados = centimetros.toLocaleString('es-ES');
    
    mostrarResultado(`${metrosFormateados} metros equivalen a ${centimetrosFormateados} centímetros y ${kilometros} kilómetros.`);
});

// Configurar Enter para conversión
const inputConversion = [document.getElementById('metros')];
configurarEnterParaOperacion(inputConversion, btnConversion);

// Manejar Comparación de dos valores
btnComparacion.addEventListener('click', function() {
    const num1 = document.getElementById('comp1').value;
    const num2 = document.getElementById('comp2').value;
    
    let hayError = false;
    
    // Validaciones (permite negativos)
    if (!validarNumero(num1, true)) {
        mostrarError('error-comp1', true);
        hayError = true;
    } else {
        mostrarError('error-comp1', false);
    }
    
    if (!validarNumero(num2, true)) {
        mostrarError('error-comp2', true);
        hayError = true;
    } else {
        mostrarError('error-comp2', false);
    }
    
    if (hayError) return;
    
    // Realizar comparación
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    
    let mayor, menor, diferencia;
    
    if (n1 > n2) {
        mayor = n1;
        menor = n2;
    } else {
        mayor = n2;
        menor = n1;
    }
    
    diferencia = mayor - menor;
    
    mostrarResultado(`El número mayor es ${mayor}, el menor es ${menor}, y su diferencia es ${diferencia}.`);
});

// Configurar Enter para comparación
const inputsComparacion = [
    document.getElementById('comp1'),
    document.getElementById('comp2')
];
configurarEnterParaOperacion(inputsComparacion, btnComparacion);