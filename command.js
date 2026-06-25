const { sequelize, Usuario } = require('./src/models');

const action = process.argv[2];

if (!action) {
  console.log('Uso: node command.js [action]');
  console.log('Ações disponíveis:');
  console.log('  migrate  - Sincroniza o banco de dados e cria o usuário administrador padrão');
  process.exit(0);
}

if (action === 'migrate') {
  console.log('Iniciando sincronização do banco de dados...');
  sequelize.sync({ alter: true })
    .then(async () => {
      console.log('Banco de dados sincronizado com sucesso.');
      
      // Criação de usuário padrão para testes / avaliação
      console.log('Verificando usuário padrão...');
      const defaultEmail = 'admin@todo.com';
      const defaultPassword = 'admin123';

      const [usuario, criado] = await Usuario.findOrCreate({
        where: { email: defaultEmail },
        defaults: {
          email: defaultEmail,
          senha: defaultPassword // O hook de bcrypt cuidará do hash automaticamente!
        }
      });

      if (criado) {
        console.log(`Usuário padrão criado com sucesso!`);
        console.log(`  E-mail: ${defaultEmail}`);
        console.log(`  Senha: ${defaultPassword}`);
      } else {
        console.log('Usuário padrão já existe no banco de dados.');
      }

      console.log('Sincronização e população inicial concluídas!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Erro ao sincronizar banco de dados:', error);
      process.exit(1);
    });
} else {
  console.error(`Ação desconhecida: ${action}`);
  process.exit(1);
}
