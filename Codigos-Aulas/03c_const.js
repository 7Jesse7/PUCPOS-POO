function testeConst() {
    const const01 = {propriedade: "valor"}
    console.log("01a." + const01.propriedade)

    const01 = {propriedade: "novo valor"}       // remeterá erro, pq já foi associado obj anteriormente
    console.log("02a." + const01.propriedade)
}

testeConst()