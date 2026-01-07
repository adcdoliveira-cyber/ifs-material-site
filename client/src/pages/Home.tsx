import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Heart, Brain, Lightbulb, Compass, BookOpen, Zap } from "lucide-react";
import { useState } from "react";
import { Streamdown } from "streamdown";

export default function Home() {
  const [activeTab, setActiveTab] = useState("teoria");

  const teoriaContent = `
## O Modelo IFS (Internal Family Systems)

O modelo Internal Family Systems (Sistemas Familiares Internos), desenvolvido por Richard Schwartz, propõe que a mente não é uma entidade singular, mas sim composta por múltiplas subpersonalidades, ou **Partes**, cada uma com suas próprias qualidades, sentimentos e perspectivas.

### O Self

O **Self** é o núcleo inato de cada indivíduo, uma essência de sabedoria, compaixão e recursos que pode liderar e harmonizar as Partes. O Self é caracterizado por oito qualidades essenciais, conhecidas como os **Oito Cs**:

- **Curiosidade**: A capacidade de explorar e questionar sem julgamento
- **Calma**: Um estado de tranquilidade e equilíbrio
- **Confiança**: A certeza em sua capacidade de lidar com desafios
- **Compaixão**: O cuidado genuíno por si mesmo e pelos outros
- **Criatividade**: A capacidade de gerar novas ideias e soluções
- **Clareza**: A visão clara e a compreensão das situações
- **Coragem**: A força para enfrentar dificuldades
- **Conectividade**: O senso de conexão com si mesmo, com os outros e com o mundo

### As Partes

As **Partes** são aspectos da psique que se manifestam com pensamentos, sentimentos e comportamentos distintos. Elas são categorizadas em três tipos principais:

#### Exilados
Os **Exilados** são Partes jovens e vulneráveis que carregam a dor de experiências traumáticas ou difíceis do passado. Elas são frequentemente isoladas e protegidas por outras Partes para evitar que sua dor inunde o sistema. Essas Partes carregam emoções intensas como vergonha, medo, tristeza e sentimentos de indignidade.

#### Protetores (Gerentes)
Os **Gerentes** são Partes que atuam de forma proativa para evitar que os Exilados sejam ativados e que o indivíduo sinta a dor associada a eles. Eles buscam manter o controle, a ordem e a segurança no dia a dia, utilizando estratégias como perfeccionismo, controle, crítica interna, ou busca por aprovação.

#### Protetores (Bombeiros)
Os **Bombeiros** são Partes que reagem de forma impulsiva e muitas vezes extrema quando a dor dos Exilados irrompe, ou quando os Gerentes falham em sua tarefa de contê-la. Suas estratégias incluem vícios, compulsões, comportamentos autodestrutivos, dissociação ou explosões emocionais, tudo para desviar a atenção da dor interna.

### O Objetivo da Terapia IFS

O objetivo da terapia IFS é ajudar o indivíduo a acessar o Self, que então pode se relacionar com as Partes com curiosidade e compaixão, curando os Exilados e liberando os Protetores de seus papéis extremos, permitindo que todo o sistema funcione em harmonia.
  `;

  const exerciciosContent = `
## Exercícios Práticos de IFS - Guia Completo

### 1. Respiração Consciente (Grounding)

**Objetivo**: Ancorar a atenção no momento presente e no corpo.

**Duração**: 5-10 minutos

**Instruções**:
1. Encontre uma posição confortável, sentado ou deitado
2. Feche os olhos, se desejar
3. Inspire profundamente pelo nariz, sentindo o ar preencher os pulmões
4. Expire lentamente pela boca
5. Continue por 5-10 minutos, focando na sensação do ar

**Variações**: Conte até 4 na inspiração, retenha por 4, expire em 4. Isso regula o sistema nervoso.

### 2. Exercício dos 5 Sentidos (5-4-3-2-1)

**Objetivo**: Trazer a consciência de volta ao ambiente externo e ao presente.

**Duração**: 5-10 minutos

**Instruções**:
1. Nomeie 5 coisas que pode **ver** (descreva cores, formas, texturas)
2. Nomeie 4 coisas que pode **tocar** (e toque uma delas, sentindo a textura)
3. Nomeie 3 coisas que pode **ouvir** (sons próximos e distantes)
4. Nomeie 2 coisas que pode **cheirar** (aromas do ambiente)
5. Nomeie 1 coisa que pode **saborear** (ou imagine um sabor)

**Explicação**: Este exercício é particularmente eficaz para clientes em dissociação ou pânico, pois engaja todos os sentidos e traz a consciência para o presente imediato.

### 3. Conectando com as 8 Cs do Self

**Objetivo**: Fortalecer a conexão com as qualidades do Self.

**Duração**: 10-15 minutos

**Instruções**:
1. Encontre uma posição confortável
2. Traga a atenção para o centro de seu ser, seu coração
3. Para cada uma das 8 Cs, pergunte-se: "Onde sinto isso em meu corpo?"
4. Observe como cada qualidade se manifesta (sensações, cores, temperaturas)
5. Ao final, permita-se absorver essas qualidades
6. Anote qual(is) Cs se destacaram mais para você

**Explicação**: Este exercício ajuda o cliente a desenvolver uma relação consciente com o Self e suas qualidades. Muitos clientes descobrem que certas Cs são mais acessíveis que outras, o que oferece informações valiosas sobre seu sistema.

### 4. Exercício de Unblending (Desblendar)

**Objetivo**: Separar-se de uma Parte para observá-la com curiosidade e compaixão.

**Duração**: 10-15 minutos

**Instruções**:
1. Identifique uma emoção intensa recente (ansiedade, raiva, tristeza)
2. Pergunte: "Que Parte de mim está sentindo isso?"
3. Imagine essa Parte se afastando um pouco, criando espaço
4. Do lugar do Self, observe a Parte com curiosidade: "Onde você está? Que aspecto tem?"
5. Pergunte: "O que você precisa de mim agora?"
6. Observe como a intensidade da emoção muda quando você se desblendar

**Explicação Detalhada**: O unblending é fundamental no IFS. Quando estamos blended (misturados) com uma Parte, não conseguimos observá-la objetivamente. Estamos identificados com ela, vivenciando suas emoções como se fossem nossas. O unblending cria espaço entre o Self e a Parte, permitindo que você observe a Parte como um observador compassivo. Esta técnica é especialmente útil para clientes que se sentem sobrecarregados por emoções intensas.

### 5. Mapeamento de Partes (Parts Mapping)

**Objetivo**: Criar uma compreensão visual e estruturada do sistema interno.

**Duração**: 20-30 minutos

**Instruções**:
1. Pegue papel e canetas coloridas
2. Desenhe ou escreva as diferentes Partes que você identifica
3. Para cada Parte, explore: nome, idade aparente, localização no corpo, cor ou imagem
4. Pergunte sobre as relações entre as Partes: quem protege quem? Quem trabalha contra quem?
5. Identifique os Exilados, Gerentes e Bombeiros
6. Observe onde o Self está no mapa e como ele se relaciona com as Partes

**Explicação Detalhada**: O mapeamento de Partes oferece uma representação concreta do sistema interno. Muitos clientes encontram valor em visualizar suas Partes desta forma, pois ajuda a normalizar a experiência de ter múltiplas vozes internas. O mapeamento também revela dinâmicas que podem não ser óbvias em conversas verbais, como alianças entre Partes ou conflitos não resolvidos.

### 6. Diálogo Escrito com as Partes (Journaling)

**Objetivo**: Facilitar a comunicação entre o Self e as Partes através da escrita.

**Duração**: 15-20 minutos

**Instruções**:
1. Escolha uma Parte com a qual deseja dialogar
2. Escreva uma pergunta do Self para a Parte (ex: "O que você está tentando proteger?")
3. Coloque a caneta na mão não-dominante e deixe a Parte responder
4. Continue o diálogo por 10-15 minutos
5. Releia o diálogo e reflita sobre o que aprendeu

**Explicação Detalhada**: A escrita com a mão não-dominante ajuda a acessar perspectivas diferentes e pode facilitar a expressão de Partes que têm dificuldade em se comunicar verbalmente. Este exercício é particularmente poderoso para clientes que são mais visuais ou que têm dificuldade em acessar o Self através de meditação. O processo de escrita também cria um registro que o cliente pode revisitar.

### 7. Técnica do "Espaço Seguro Interno"

**Objetivo**: Criar um lugar interno onde o cliente pode se sentir seguro durante o trabalho com Partes.

**Duração**: 15-20 minutos

**Instruções**:
1. Feche os olhos e visualize um lugar onde você se sente completamente seguro
2. Explore todos os detalhes: cores, sons, aromas, texturas, temperatura
3. Convide o Self a estar neste espaço
4. Pergunte se as Partes podem estar presentes aqui também
5. Use este espaço como ponto de partida para diálogos com Partes

**Explicação Detalhada**: O espaço seguro interno é um recurso essencial, especialmente ao trabalhar com trauma. Ele oferece um contentor para o trabalho emocional intenso e permite que o cliente se sinta protegido enquanto explora Partes vulneráveis. Alguns clientes podem precisar de tempo para desenvolver um espaço seguro robusto antes de fazer trabalho mais profundo.

### 8. Exercício de Reconhecimento de Gatilhos

**Objetivo**: Ajudar o cliente a identificar quais eventos ativam certas Partes.

**Duração**: 15-20 minutos

**Instruções**:
1. Pense em situações recentes onde teve uma reação emocional forte
2. Para cada situação, pergunte: "Que Parte foi ativada?"
3. Explore o gatilho: o que na situação ativou essa Parte?
4. Pergunte: "O que essa Parte estava tentando proteger você de?"
5. Crie uma lista de gatilhos e as Partes associadas

**Explicação Detalhada**: Compreender os gatilhos é crucial para o trabalho de IFS. Quando o cliente consegue reconhecer que uma reação forte é uma Parte sendo ativada por um gatilho, ele ganha agência. Em vez de se sentir fora de controle, ele pode começar a trabalhar com a Parte e explorar o que ela está tentando protegê-lo. Este conhecimento é o primeiro passo para a mudança.

### 9. Técnica de Respiração Alternada (Nadi Shodhana)

**Objetivo**: Equilibrar o sistema nervoso e facilitar o acesso ao Self.

**Duração**: 5-10 minutos

**Instruções**:
1. Sente-se confortavelmente com a coluna reta
2. Feche a narina direita com o polegar
3. Inspire pela narina esquerda contando até 4
4. Feche ambas as narinas e retenha o ar contando até 4
5. Abra a narina direita e expire contando até 4
6. Inspire pela narina direita contando até 4
7. Repita o ciclo 5-10 vezes

**Explicação Detalhada**: Esta técnica de respiração, originária de práticas yogues, é particularmente eficaz para equilibrar o sistema nervoso. Ela ativa ambos os hemisférios cerebrais e pode ajudar clientes que estão muito ativados ou dissociados a retornar a um estado de maior equilíbrio. Muitos clientes acham esta técnica mais acessível que meditação tradicional.

### 10. Exercício de Compaixão Radiante

**Objetivo**: Cultivar compaixão genuína em relação às Partes, especialmente aquelas que causam sofrimento.

**Duração**: 10-15 minutos

**Instruções**:
1. Identifique uma Parte que causa dificuldade (ex: um Bombeiro que causa comportamentos autodestrutivos)
2. Reconheça que esta Parte, apesar de seus métodos problemáticos, está tentando ajudar
3. Coloque a mão no coração e sinta a gratidão por seu esforço
4. Visualize luz ou calor emanando do seu coração em direção a esta Parte
5. Mentalmente diga: "Eu vejo você. Eu aprecio seu esforço. Há formas melhores de me ajudar."

**Explicação Detalhada**: A compaixão é o antídoto para a vergonha e a auto-crítica. Quando clientes conseguem sentir compaixão genuína por suas Partes problemáticas, ocorre uma transformação. As Partes se sentem finalmente vistas e apreciadas, o que frequentemente leva a uma disposição natural em mudar seus comportamentos. Este exercício é especialmente poderoso para clientes que têm uma relação adversarial com suas Partes.
  `;

  const meditacoesContent = `
## Meditações Guiadas - Scripts Completos

### Meditação do Caminho para o Self

**Duração**: 15-20 minutos

Esta meditação ajuda a acessar o Self e suas qualidades naturais.

**Script**:

"Encontre uma posição confortável... feche os olhos, se desejar... comece a focar na sua respiração... sinta o ar entrando e saindo...

Agora, imagine-se em um lugar seguro e tranquilo. À sua frente, há um caminho que leva a um lugar ainda mais profundo dentro de você, onde seu Self reside.

À medida que você caminha, pode encontrar algumas Partes (pensamentos, emoções, sensações). Agradeça a elas por estarem presentes e peça que se afastem um pouco, observando-as com curiosidade e compaixão.

Continue no caminho até chegar a um lugar onde você sente uma profunda sensação de calma, clareza, compaixão e confiança. Este é o seu Self.

Permita-se absorver as qualidades do Self. Sinta a presença, a sabedoria e o amor incondicional.

Quando estiver pronto, traga a consciência de volta ao seu corpo e ao ambiente."

### Meditação para Conectar com um Protetor

**Duração**: 10-15 minutos

Esta meditação facilita a conexão compassiva com uma Parte Protetora.

**Script**:

"Encontre uma posição confortável... feche os olhos... respire profundamente...

Traga à sua mente uma Parte Protetora com a qual você gostaria de se conectar... pode ser um Gerente que se preocupa muito, ou um Bombeiro que busca distração...

Apenas observe essa Parte... onde você a sente em seu corpo?... que imagem ou sensação ela tem?...

Agora, a partir do seu Self, que é um lugar de calma e curiosidade, aproxime-se dessa Parte... não para mudá-la, mas para conhecê-la...

Pergunte a ela: 'Qual é a sua intenção positiva para mim? O que você está tentando fazer por mim?'...

Agradeça a essa Parte por compartilhar... valide o esforço dela... 'Eu vejo que você está tentando me proteger de algo importante'...

Quando estiver pronto, traga sua atenção de volta à sua respiração e, lentamente, abra os olhos."

### Meditação para Descarregar um Exilado (Unburdening)

**Duração**: 20-30 minutos

Esta meditação guia o processo de descarregar um Exilado de suas cargas emocionais.

**Script**:

"Encontre uma posição confortável... feche os olhos... respire profundamente...

Com a permissão dos Protetores, convide um Exilado para vir à sua consciência... pode ser uma Parte que carrega tristeza, vergonha ou medo...

Onde você sente essa Parte em seu corpo?... que idade ela tem?... que imagem ela tem?...

A partir do seu Self, que é um lugar de amor e compaixão, aproxime-se dessa Parte...

Deixe-a saber que você está aqui para ela, que você a vê e a ouve...

Pergunte a ela: 'O que aconteceu com você? Que dor você carrega?'...

Apenas testemunhe a dor dela... sem tentar consertar, apenas estar presente...

Agora, pergunte: 'Você está pronto para liberar essa carga?'...

Se a resposta for sim, convide o Exilado a visualizar a liberação dessa carga... pode ser como uma nuvem escura se dissipando, ou um peso sendo entregue a um rio que o leva embora...

Observe a Parte se sentir mais leve, mais livre...

Agora, o Self pode convidar novas qualidades para essa Parte... talvez paz, alegria, segurança, valor...

Veja essa Parte se transformando, se sentindo amada e segura...

Acolha essa Parte de volta ao seu sistema, agora curada e integrada...

Quando estiver pronto, traga sua atenção de volta à sua respiração e, lentamente, abra os olhos."
  `;

  const orientacoesContent = `
## Orientações Pós-Prática

### Reconhecer a Existência das Partes

Após as práticas, é importante manter a consciência das Partes em sua vida diária:

**Diário de Partes**: Mantenha um registro das Partes que surgem, suas funções, emoções e interações com o Self. Isso ajuda a aumentar a consciência e a familiaridade com o sistema interno.

**Check-in Diário**: Faça pequenos check-ins consigo mesmo ao longo do dia, perguntando: "Que Parte está ativa em mim agora? O que ela precisa?" Isso fortalece a Self-liderança e a capacidade de observar as Partes sem se misturar a elas.

### Validar Emoções

A validação é fundamental para o processo de cura:

**Auto-Compaixão**: Pratique a auto-compaixão em relação às suas Partes e às emoções que elas carregam. Lembre-se de que todas as Partes têm uma intenção positiva, mesmo que suas ações sejam problemáticas.

**Normalização**: Normalize a experiência de ter Partes e emoções intensas. Isso é uma parte natural da experiência humana. Não há nada de errado em ter Partes; o objetivo é harmonizá-las.

### Manter a Conexão com o Self

**Práticas de Mindfulness**: Dedique alguns minutos diários à meditação ou mindfulness para fortalecer a conexão com o Self. Mesmo 5-10 minutos por dia podem fazer uma grande diferença.

**Atividades que Nutrem o Self**: Identifique atividades que o ajudam a se sentir mais conectado ao seu Self (natureza, hobbies criativos, exercícios, tempo com pessoas queridas).

**Busca de Apoio**: Não hesite em buscar apoio profissional quando necessário, especialmente ao lidar com Exilados que carregam traumas profundos.
  `;

  const estudosCasoContent = `
## Estudos de Caso: Aplicação Prática do IFS

Estes estudos de caso ilustram como o modelo IFS pode ser aplicado em situações clínicas reais.

### Caso 1: A Perfeccionista com Ansiedade Crônica

**Apresentação do Cliente:**
Mariana, 32 anos, procura terapia relatando ansiedade crônica, insônia e sensação constante de inadequação. Ela trabalha como executiva e relata que nunca consegue relaxar.

**Identificação das Partes:**
- **Gerente Perfeccionista**: Mantém Mariana em constante vigilância, exigindo excelência em tudo.
- **Bombeiro Compulsivo**: Quando a ansiedade fica insuportável, a Parte a leva a compras impulsivas.
- **Exilado Ferido**: Uma Parte jovem que carrega a crença de que ela só é valiosa se for perfeita.

**Processo Terapêutico:**
1. **Grounding e Segurança**: Iniciamos com exercícios de respiração consciente.
2. **Diálogo com o Gerente**: Mariana reconheceu a intenção positiva do Gerente.
3. **Unburdening do Exilado**: Mariana pôde se aproximar do Exilado e reconhecer sua verdadeira necessidade.
4. **Integração**: O Gerente concordou em relaxar um pouco.

**Resultado:**
Mariana relata melhora significativa na ansiedade e consegue dormir melhor.

### Caso 2: O Homem com Raiva Explosiva

**Apresentação do Cliente:**
Carlos, 45 anos, é encaminhado para terapia após um episódio de raiva no trabalho.

**Identificação das Partes:**
- **Gerente Vigilante**: Monitora constantemente por sinais de desrespeito.
- **Bombeiro Explosivo**: Quando o Gerente detecta uma ameaça, o Bombeiro explode em raiva.
- **Exilado Humilhado**: Uma Parte que carrega a memória de humilhação vivida na adolescência.

**Processo Terapêutico:**
1. **Construindo Confiança**: Carlos começou a observar a raiva como uma Parte.
2. **Diálogo com o Bombeiro**: Reconhecemos que o Bombeiro estava tentando protegê-lo.
3. **Acesso ao Exilado**: Carlos pôde se aproximar do Exilado e reconhecer a dor antiga.
4. **Reparenting**: O Self de Carlos começou a oferecer validação ao Exilado.

**Resultado:**
Carlos desenvolveu maior consciência de seus gatilhos e consegue agora pausar antes de explodir.

### Caso 3: A Mulher com Comportamento Compulsivo

**Apresentação do Cliente:**
Ana, 28 anos, procura terapia por comportamento compulsivo de compras e comer em excesso.

**Identificação das Partes:**
- **Gerente Controlador**: Tenta manter Ana segura através de planejamento obsessivo.
- **Bombeiro Adictivo**: Quando a solidão se torna insuportável, o Bombeiro a leva a compras.
- **Exilado Abandonado**: Uma Parte que carrega o trauma de abandono da infância.

**Processo Terapêutico:**
1. **Identificação do Padrão**: Ana reconheceu que o comportamento compulsivo era uma tentativa de lidar com a dor.
2. **Diálogo com o Bombeiro**: Ana pôde agradecer ao Bombeiro por tentar ajudá-la.
3. **Cura do Exilado**: Ana pôde oferecer a presença e o cuidado que ela sempre desejou.
4. **Novos Recursos**: O Self de Ana desenvolveu capacidades de auto-cuidado mais saudáveis.

**Resultado:**
Ana relata diminuição significativa nos comportamentos compulsivos.

### Lições Aprendidas

1. **Todas as Partes têm Intenção Positiva**: Mesmo comportamentos destrutivos são tentativas de proteção.
2. **O Acesso ao Self é Fundamental**: Quando o cliente consegue acessar o Self, a cura se torna possível.
3. **Segurança é Essencial**: Construir confiança com os Protetores antes de abordar Exilados é crucial.
4. **A Compaixão Transforma**: Quando as Partes se sentem compreendidas, elas naturalmente relaxam.
5. **Integração é o Objetivo**: O objetivo não é eliminar Partes, mas harmonizá-las sob a liderança do Self.
  `;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">IFS Material</h1>
              <p className="text-xs text-slate-500">Guia Prático para Psicólogos</p>
            </div>
          </div>
          <Button variant="outline" className="hidden sm:flex">Sobre</Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container py-12 sm:py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6 leading-tight">
            Explore o Modelo IFS com Profundidade e Compaixão
          </h2>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Um guia prático e abrangente sobre Internal Family Systems para psicólogos experientes, com exercícios expandidos, meditações e orientações para sua prática clínica.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Compass className="w-4 h-4 mr-2" />
              Começar Agora
            </Button>
            <Button size="lg" variant="outline">
              <BookOpen className="w-4 h-4 mr-2" />
              Saiba Mais
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-12">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="teoria" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">Teoria</span>
            </TabsTrigger>
            <TabsTrigger value="exercicios" className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              <span className="hidden sm:inline">Exercícios</span>
            </TabsTrigger>
            <TabsTrigger value="meditacoes" className="flex items-center gap-2">
              <Heart className="w-4 h-4" />
              <span className="hidden sm:inline">Meditações</span>
            </TabsTrigger>
            <TabsTrigger value="orientacoes" className="flex items-center gap-2">
              <Lightbulb className="w-4 h-4" />
              <span className="hidden sm:inline">Pós-Prática</span>
            </TabsTrigger>
            <TabsTrigger value="casos" className="flex items-center gap-2">
              <Brain className="w-4 h-4" />
              <span className="hidden sm:inline">Casos</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="teoria" className="space-y-6">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                  Fundamentos do IFS
                </CardTitle>
                <CardDescription>Compreenda os conceitos essenciais do modelo</CardDescription>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <Streamdown>{teoriaContent}</Streamdown>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="exercicios" className="space-y-6">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-blue-600" />
                  Exercícios Práticos Expandidos
                </CardTitle>
                <CardDescription>10 técnicas completas com explicações detalhadas para sua prática</CardDescription>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <Streamdown>{exerciciosContent}</Streamdown>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="meditacoes" className="space-y-6">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-blue-600" />
                  Meditações Guiadas
                </CardTitle>
                <CardDescription>Scripts completos para facilitar a conexão com o Self e as Partes</CardDescription>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <Streamdown>{meditacoesContent}</Streamdown>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orientacoes" className="space-y-6">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-blue-600" />
                  Orientações Pós-Prática
                </CardTitle>
                <CardDescription>Como integrar as práticas na vida diária</CardDescription>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <Streamdown>{orientacoesContent}</Streamdown>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="casos" className="space-y-6">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-blue-600" />
                  Estudos de Caso
                </CardTitle>
                <CardDescription>Exemplos práticos de aplicação do IFS em situações clínicas reais</CardDescription>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none">
                <Streamdown>{estudosCasoContent}</Streamdown>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </section>

      {/* Features Section */}
      <section className="container py-12">
        <h3 className="text-3xl font-bold text-slate-900 mb-8 text-center">Por que usar este material?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader>
              <Brain className="w-8 h-8 text-blue-600 mb-2" />
              <CardTitle>Baseado em Pesquisa</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">Material desenvolvido com base em fontes especializadas e práticas comprovadas do modelo IFS.</p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader>
              <Heart className="w-8 h-8 text-blue-600 mb-2" />
              <CardTitle>Compassivo e Acessível</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">Linguagem clara e didática, focada em curiosidade, compaixão e regulação emocional.</p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader>
              <Zap className="w-8 h-8 text-blue-600 mb-2" />
              <CardTitle>Pronto para Usar</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">10 exercícios e meditações prontos para aplicar em suas sessões terapêuticas.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-8 mt-12">
        <div className="container text-center text-slate-600 text-sm">
          <p>© 2026 IFS Material Prático. Desenvolvido para psicólogos experientes em IFS.</p>
        </div>
      </footer>
    </div>
  );
}
