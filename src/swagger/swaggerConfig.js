const swaggerJSDoc = require('swagger-jsdoc');

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'API REST To-Do List com Tags',
    version: '1.0.0',
    description: 'Documentação da API REST desenvolvida para a prova do 2º Bimestre.',
  },
  servers: [
    {
      url: 'http://localhost:8080',
      description: 'Servidor Proxy Nginx (Host de Produção/Testes)'
    }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Insira o token JWT retornado pela rota /login no formato: Bearer [token]'
      }
    },
    schemas: {
      Usuario: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          email: { type: 'string', format: 'email' },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' }
        }
      },
      Tarefa: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          titulo: { type: 'string' },
          descricao: { type: 'string' },
          concluida: { type: 'boolean' },
          usuarioId: { type: 'integer' },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' }
        }
      },
      Tag: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          nome: { type: 'string' },
          cor: { type: 'string' },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' }
        }
      }
    }
  },
  security: [
    {
      bearerAuth: []
    }
  ],
  paths: {
    '/login': {
      post: {
        summary: 'Autenticação de Usuário',
        description: 'Retorna um token JWT para acesso às rotas protegidas.',
        security: [], // Aberto ao público
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  email: { type: 'string', example: 'admin@todo.com' },
                  senha: { type: 'string', example: 'admin123' }
                },
                required: ['email', 'senha']
              }
            }
          }
        },
        responses: {
          200: { description: 'Login efetuado com sucesso' },
          401: { description: 'Credenciais inválidas' }
        }
      }
    },
    '/usuarios': {
      get: {
        summary: 'Listar Usuários',
        responses: {
          200: {
            description: 'Lista de usuários',
            content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Usuario' } } } }
          }
        }
      },
      post: {
        summary: 'Criar Usuário',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  email: { type: 'string', example: 'novo@todo.com' },
                  senha: { type: 'string', example: 'senha123' }
                },
                required: ['email', 'senha']
              }
            }
          }
        },
        responses: {
          201: { description: 'Usuário criado' },
          400: { description: 'E-mail em uso ou inválido' }
        }
      }
    },
    '/usuarios/{id}': {
      get: {
        summary: 'Obter Usuário',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          200: { content: { 'application/json': { schema: { $ref: '#/components/schemas/Usuario' } } } },
          404: { description: 'Não encontrado' }
        }
      },
      put: {
        summary: 'Atualizar Usuário',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  email: { type: 'string' },
                  senha: { type: 'string' }
                }
              }
            }
          }
        },
        responses: {
          200: { description: 'Atualizado com sucesso' },
          404: { description: 'Não encontrado' }
        }
      },
      delete: {
        summary: 'Excluir Usuário',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          200: { description: 'Removido com sucesso' },
          404: { description: 'Não encontrado' }
        }
      }
    },
    '/tarefas': {
      get: {
        summary: 'Listar Tarefas do Usuário Autenticado',
        responses: {
          200: {
            content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Tarefa' } } } }
          }
        }
      },
      post: {
        summary: 'Criar Tarefa',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  titulo: { type: 'string', example: 'Estudar para a prova de DW' },
                  descricao: { type: 'string', example: 'Ler slides de Docker e Sequelize' }
                },
                required: ['titulo']
              }
            }
          }
        },
        responses: {
          201: { description: 'Criada com sucesso' }
        }
      }
    },
    '/tarefas/{id}': {
      get: {
        summary: 'Obter Tarefa',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          200: { content: { 'application/json': { schema: { $ref: '#/components/schemas/Tarefa' } } } },
          404: { description: 'Não encontrada' }
        }
      },
      put: {
        summary: 'Atualizar Tarefa',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  titulo: { type: 'string' },
                  descricao: { type: 'string' },
                  concluida: { type: 'boolean' }
                }
              }
            }
          }
        },
        responses: {
          200: { description: 'Atualizada com sucesso' }
        }
      },
      delete: {
        summary: 'Excluir Tarefa',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          200: { description: 'Removida com sucesso' }
        }
      }
    },
    '/tarefas/{id}/tags': {
      post: {
        summary: 'Associar Tag à Tarefa (Tabela Pivô)',
        parameters: [{ name: 'id', in: 'path', required: true, description: 'ID da Tarefa', schema: { type: 'integer' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  tagId: { type: 'integer', example: 1 }
                },
                required: ['tagId']
              }
            }
          }
        },
        responses: {
          201: { description: 'Associação criada com sucesso' },
          400: { description: 'Tag já associada ou parâmetros inválidos' },
          404: { description: 'Tarefa ou Tag não encontrada' }
        }
      }
    },
    '/tarefas/{id}/tags/{tagId}': {
      delete: {
        summary: 'Desassociar Tag da Tarefa (Tabela Pivô)',
        parameters: [
          { name: 'id', in: 'path', required: true, description: 'ID da Tarefa', schema: { type: 'integer' } },
          { name: 'tagId', in: 'path', required: true, description: 'ID da Tag', schema: { type: 'integer' } }
        ],
        responses: {
          200: { description: 'Associação removida com sucesso' },
          404: { description: 'Associação não encontrada' }
        }
      }
    },
    '/tags': {
      get: {
        summary: 'Listar Tags',
        responses: {
          200: {
            content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Tag' } } } }
          }
        }
      },
      post: {
        summary: 'Criar Tag',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  nome: { type: 'string', example: 'Faculdade' },
                  cor: { type: 'string', example: '#FF0000' }
                },
                required: ['nome']
              }
            }
          }
        },
        responses: {
          201: { description: 'Criada com sucesso' },
          400: { description: 'Tag existente ou formato de cor inválido' }
        }
      }
    },
    '/tags/{id}': {
      get: {
        summary: 'Obter Tag',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          200: { content: { 'application/json': { schema: { $ref: '#/components/schemas/Tag' } } } },
          404: { description: 'Não encontrada' }
        }
      },
      put: {
        summary: 'Atualizar Tag',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  nome: { type: 'string' },
                  cor: { type: 'string' }
                }
              }
            }
          }
        },
        responses: {
          200: { description: 'Atualizada com sucesso' }
        }
      },
      delete: {
        summary: 'Excluir Tag',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          200: { description: 'Removida com sucesso' }
        }
      }
    }
  }
};

const options = {
  swaggerDefinition,
  apis: [], // Não precisamos buscar nos arquivos porque já definimos tudo de forma estática e segura acima
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
