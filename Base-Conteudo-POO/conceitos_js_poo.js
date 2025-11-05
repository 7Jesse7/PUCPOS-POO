// Classe base: Pessoa
class Pessoa {
    // Atributos privados (encapsulamento)
    #nome;
    #idade;
  
    // Atributo estático compartilhado por todas as instâncias
    static especie = 'Humano';
  
    // Construtor
    constructor(nome, idade) {
      this.#nome = nome; // uso de this para referenciar o objeto
      this.#idade = idade;
    }
  
    // Método público
    apresentar() {
      return `Olá, meu nome é ${this.#nome} e tenho ${this.#idade} anos.`;
    }
  
    // Método getter para acessar atributo privado
    get idade() {
      return this.#idade;
    }
  
    // Método setter para modificar atributo privado com validação
    set idade(novaIdade) {
      if (novaIdade > 0) {
        this.#idade = novaIdade;
      }
    }
  }
  
  // Classe derivada: Aluno (herança de Pessoa)
  class Aluno extends Pessoa {
    constructor(nome, idade, curso) {
      super(nome, idade); // chamada ao construtor da classe pai
      this.curso = curso;
    }
  
    // Polimorfismo: sobrescrevendo o método apresentar
    apresentar() {
      return `${super.apresentar()} Estou cursando ${this.curso}.`;
    }
  }
  
  // Criação de objetos
  const alunos = [
    new Aluno('Ana', 22, 'Engenharia'),
    new Aluno('Bruno', 25, 'Computação'),
    new Aluno('Carla', 20, 'Física')
  ];
  
  // Arrow function como função de alta ordem
  // Função de filtragem: alunos com idade maior que 21
  const maiores = alunos.filter(aluno => aluno.idade > 21);
  
  // Função de mapeamento: nomes dos alunos
  const nomes = alunos.map(aluno => aluno.apresentar());
  
  // Função de redução: somar idades
  const somaIdades = alunos.reduce((acc, aluno) => acc + aluno.idade, 0);
  
  // Exibindo resultados
  console.log(nomes);
  console.log(`Total de idade dos alunos: ${somaIdades}`);
  console.log(`Espécie dos alunos: ${Pessoa.especie}`);