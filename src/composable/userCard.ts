import { ref } from 'vue';
export const useCard=()=>{


const productos =ref([
  {
  id:1,
  nombre:"Computadora",
  cantidad: 25,
  color: "Azul",
  marca:"Hp"
  },
   {
  id:2,
  nombre:"Computadora",
  cantidad: 25,
  color: "Azul",
  marca:"Hp"
  },
   {
  id:3,
  nombre:"Computadora",
  cantidad: 25,
  color: "Azul",
  marca:"Hp"
  }
])

//funcion que reciba un argumento 
function incrementar(id:number){
  //productos.value.cantidad++
  const producto = productos.value.find((producto)=>producto.id===id)
  //si no se cumple sale de if y no se ejecuta el resto 
  if(!producto)return
  producto.cantidad++

}
function decrementar(id:number){
  //productos.value.cantidad--
  const producto = productos.value.find((producto)=>producto.id===id)
  if(!producto)return
  producto.cantidad--
}


    return{
        productos,
        incrementar,
        decrementar

    }
}