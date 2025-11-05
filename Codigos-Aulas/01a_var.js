function testeVar() {
    var var01 = "var 01"
    {                                  // declarando variavel dentro de um bloco
        var var02 = "var 02"
        console.log("01a." + var01)
        console.log("01b." + var02)
    }

    console.log("02a." + var01)
    console.log("02b." + var02)
}

testeVar()