# Inventory App Test

Testes end-to-end automatizados para site de inventário [SauceDemo](https://www.saucedemo.com/) utilizando [Playwright](https://playwright.dev/).

## Testes

### Login (`tests/login.spec.ts`)
- Login bem-sucedido com credenciais válidas
- Tentativa de login com credenciais inválidas (espera mensagem de erro)

### Inventário (`tests/inventory.spec.ts`)
- Valida que o nome de cada item do inventário começa com o texto "Sauce Labs"

## Requisitos

- Node.js
- npm

## Instalação

```bash
npm install
npx playwright install
```

## Executando os Testes

```bash
npm test
```

Os testes rodam no **Chromium** e **Firefox** por padrão, em modo com interface gráfica e `slowMo: 300ms`.

## Configuração

Principais configurações em `playwright.config.ts`:

| Opção | Valor |
|---|---|
| Navegadores | Chromium, Firefox |
| Headless | false |
| Vídeo | on |
| Screenshot | only-on-failure |
| Tentativas (CI) | 2 |

## Relatórios

Após a execução, abra o relatório HTML:

```bash
npx playwright show-report
```
