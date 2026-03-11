// Buenas tardes mi estimado profesor, el dia de le traigo un codigo pa imprimir una matriz usando una funcion.
// Este codigo funcionara a partir de un for, para que la matriz se imprima con lo que se ponga en la funcion
// Se usara una funcion llamada matrix, la cual se le pasara como parametro una matriz, y esta se encargara de imprimirla
// Se tendra que crear la matriz a puro string, para que se pueda imprimir de la forma correcta, y se le pasara a la funcion para que esta se encargue de imprimirla
// Se le indicara a la matriz un numero asignado por el usuario, para que el largo y ancho de esta matriz sea de este numero (por ejemplo 2, que sea un 2 x 2)

let row = 4; // filas
let matrix1 = "";

function matrix(row){ 
  for(let i = 0; i < row; i++){ // columnas
      for(let j = 0; j < row; j++){ // filas
        matrix1 = matrix1 + "[" + i + "," + j + "]"; // se le asigna a la matriz el numero de fila y columna, para que se imprima de la forma correcta
      }
    matrix1 = matrix1 + "\n" // se le asigna a la matriz un salto de linea, para que se imprima de la forma correcta
    }
}

matrix(row); // se llama a la funcion matrix, y se le pasa como parametro el numero de filas que se quiere que tenga la matriz
console.log(matrix1) // se imprime la matriz, y se vera de la forma correcta, con el numero de filas y columnas que se le asigno a la matriz, y con el numero de fila y columna que se le asigno a cada elemento de la matriz