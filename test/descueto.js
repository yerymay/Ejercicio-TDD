
/*
const calcularPago = () => {
    
}

*/

const calcularPago = (monto) => {
    if (monto > 300) {
        const descuento = monto * 0.10;
        return monto - descuento;
    } else {
        return monto;
    }
}
    

module.exports = { calcularPago };