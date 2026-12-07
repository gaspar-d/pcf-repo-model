# ContosoPcfSample

Exemplo de repositório de um controle PCF para Dynamics 365: é assim que um repositório novo fica logo depois de criado.
`Contoso`, `ContosoPcfSample` e `TextInput` são exemplos e serão trocados pelos dados do formulário.

| Item | Valor |
|---|---|
| Controle | `Contoso.Controls.TextInput` (v1.0.0) |
| Solution | `ContosoPcfSample` (v1.0.0.0) |
| Publisher | `contoso` (prefixo `cto`) |

## Estrutura

```text
build.sh                         build completo: testes, lint, controle e .zip da solution
controls/TextInput/              o controle (TypeScript)
  TextInput/index.ts             código do controle
  TextInput/index.test.ts        testes de exemplo
  TextInput/ControlManifest.Input.xml   nome, versão e propriedades do controle
solutions/ContosoPcfSample/      o pacote importado no Dataverse
```

## Uso

Pré-requisitos: Node.js 24 (LTS) e .NET SDK 8. Use a mesma versão do Node no pipeline: versões diferentes do npm rejeitam o `package-lock.json`. A Power Platform CLI (`pac`) não é necessária.

```bash
cd controls/TextInput
npm ci              # instala as dependências exatas do package-lock.json
npm start watch     # testa o controle no navegador (harness local)
npm test            # testes
npm run build       # lint + build do controle
```

Pacote da solution (o mesmo comando do pipeline):

```bash
./build.sh Release   # managed   -> solutions/ContosoPcfSample/bin/Release/ContosoPcfSample.zip
./build.sh Debug     # unmanaged
```

A cada release, aumente a versão no `ControlManifest.Input.xml` e no `Solution.xml`.

## O que este modelo já traz

1. **Lint** com as regras da Microsoft para Power Apps; erro de lint quebra o build.
2. **Dependências travadas** (`package-lock.json` + `npm ci`).
3. **Controle de exemplo acessível** (nome acessível, estado desabilitado).
4. **Testes de exemplo** para copiar.
5. **Checklist de PR** com versão, testes, acessibilidade e licenciamento.
