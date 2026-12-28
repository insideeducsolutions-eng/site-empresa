
import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import HolographicCard from "@/components/HolographicCard";
import CircuitLines from "@/components/CircuitLines";
import PageLayout from "@/components/PageLayout";
import { Monitor, BookOpen, Code, Brain, BarChart3, Shield, ArrowRight, X, CheckCircle2, Lightbulb } from "lucide-react";
import techSolucoes from "@/assets/tech-solucoes.jpg";

const solutions = [
  {
    icon: Monitor,
    title: "Inteligência Artificial na Educação",
    desc: "Desenvolvimento de assistentes inteligentes, tutores virtuais e ferramentas de IA para personalização e otimização dos processos de ensino e aprendizagem.",
    longText: `A Inteligência Artificial representa uma importante evolução na maneira como os processos educacionais são planejados, executados e acompanhados. Desenvolvemos soluções tecnológicas baseadas em inteligência artificial para apoiar professores, estudantes e gestores, promovendo experiências de aprendizagem mais personalizadas, dinâmicas e eficientes.

    Nossas soluções incluem tutores virtuais inteligentes, assistentes pedagógicos, chatbots educacionais e ferramentas de geração automatizada de conteúdos, atividades e avaliações. Por meio de tecnologias de IA generativa e processamento de linguagem natural, é possível facilitar o acesso ao conhecimento, apoiar o planejamento pedagógico e reduzir tarefas operacionais.

    Também exploramos recursos de análise de dados e aprendizagem adaptativa para identificar necessidades individuais, acompanhar a evolução dos estudantes e oferecer recomendações de aprendizagem. Dessa forma, a inteligência artificial atua como uma ferramenta estratégica de apoio à educação, ampliando as possibilidades de ensino e contribuindo para a transformação digital das instituições.`,
    features: [
      "Tutores virtuais com inteligência artificial generativa",
      "Assistentes inteligentes para professores e gestores",
      "Geração automatizada de planos de aula e atividades",
      "Criação inteligente de avaliações e questionários",
      "Personalização de trilhas de aprendizagem",
      "Correção e análise automatizada de atividades",
      "Chatbots para atendimento educacional",
      "Processamento de linguagem natural",
      "Análise preditiva de desempenho e evasão escolar",
      "Automação de tarefas pedagógicas e administrativas"
    ]
  },
  {
    icon: BookOpen,
    title: "Plataformas de Ensino (LMS)",
    desc: "Ambientes digitais para ensino, aprendizagem e gestão de cursos, com recursos interativos e acompanhamento do desenvolvimento dos estudantes.",
    longText: `Desenvolvemos e implantamos plataformas digitais de aprendizagem (Learning Management System – LMS) destinadas à organização, disponibilização e gerenciamento de experiências educacionais. Esses ambientes permitem que instituições de ensino, empresas e organizações ofereçam cursos presenciais, híbridos ou totalmente online, centralizando conteúdos, atividades, avaliações e interações em um único espaço digital.

    As plataformas possibilitam o gerenciamento de cursos, turmas, estudantes e professores, além da criação de trilhas de aprendizagem personalizadas, atividades interativas, avaliações online e emissão automatizada de certificados. Recursos de gamificação, videoaulas, fóruns e videoconferências ampliam o engajamento e favorecem a participação dos usuários.

    Com arquitetura escalável e acesso multiplataforma, as soluções podem atender diferentes dimensões e necessidades institucionais. Também permitem acompanhar o progresso dos estudantes por meio de indicadores de desempenho, frequência e engajamento, oferecendo informações importantes para o aprimoramento das estratégias de ensino e aprendizagem.`,
    features: [
      "Arquitetura escalável e hospedagem em nuvem",
      "Gestão de cursos, turmas, alunos e professores",
      "Trilhas de aprendizagem personalizadas",
      "Motor de gamificação e recompensas",
      "Avaliações e atividades interativas",
      "Emissão automatizada de certificados",
      "Monitoramento de progresso e desempenho",
      "Métricas de engajamento em tempo real",
      "Integração com ferramentas de videoconferência",
      "Acesso multiplataforma (web, tablets e smartphones)"
    ]
  },
  {
    icon: Code,
    title: "Aplicativos Educacionais",
    desc: "Aplicações digitais interativas para aprendizagem, comunicação e acompanhamento educacional, desenvolvidas para diferentes dispositivos e necessidades.",
    longText: `Desenvolvemos aplicativos educacionais que utilizam a tecnologia móvel para ampliar o acesso à educação, facilitar a comunicação institucional e proporcionar novas experiências de aprendizagem. As aplicações são projetadas para atender às necessidades de escolas, universidades, professores, estudantes e demais organizações que buscam modernizar seus processos por meio de soluções digitais.

    Os aplicativos podem contemplar recursos de aprendizagem interativa, jogos educativos, acompanhamento de atividades, consulta de informações acadêmicas, comunicação entre escola e família e acesso a conteúdos pedagógicos. As interfaces são planejadas para oferecer uma experiência intuitiva, responsiva e acessível, considerando diferentes perfis de usuários e dispositivos.

    Também desenvolvemos soluções com integração a plataformas educacionais e sistemas externos, sincronização de dados em nuvem, notificações e funcionalidades offline. Dessa forma, os aplicativos tornam-se ferramentas estratégicas para aproximar os usuários das instituições, ampliar a participação e facilitar o acompanhamento das atividades educacionais.`,
    features: [
      "Desenvolvimento de aplicativos multiplataforma",
      "Interfaces intuitivas e acessibilidade digital",
      "Experiências de aprendizagem gamificadas",
      "Notificações e comunicação em tempo real",
      "Recursos interativos e multimídia",
      "Sincronização de dados em nuvem",
      "Acompanhamento individualizado do estudante",
      "Funcionalidade offline com sincronização posterior",
      "Integração com plataformas educacionais",
      "Painéis de acompanhamento de utilização e desempenho"
    ]
  },
  {
    icon: Brain,
    title: "Sistemas de Gestão Educacional",
    desc: "Soluções digitais para automação e gerenciamento de processos educacionais, acadêmicos e administrativos.",
    longText: `Desenvolvemos sistemas de gestão educacional voltados à modernização e integração dos processos acadêmicos, administrativos e operacionais de instituições de ensino. Essas soluções permitem centralizar informações, automatizar rotinas e otimizar o gerenciamento das atividades institucionais, proporcionando maior organização, agilidade e eficiência.

    Os sistemas podem contemplar módulos de matrícula, gestão de alunos, cadastro de professores, organização de turmas, diário de classe eletrônico, controle de frequência, lançamento de notas, histórico escolar e gestão financeira. Também podem disponibilizar portais específicos para estudantes, professores e responsáveis, facilitando o acesso às informações e a comunicação institucional.

    Por meio da integração entre módulos, automação de processos e geração de relatórios gerenciais, as instituições passam a contar com informações mais organizadas e acessíveis para acompanhar suas atividades. O objetivo é reduzir tarefas manuais, minimizar inconsistências, otimizar recursos e oferecer melhores condições para a gestão educacional e a tomada de decisões.`,
    features: [
      "Gestão integrada de matrículas e registros acadêmicos",
      "Diário de classe e frequência eletrônicos",
      "Controle de notas e desempenho escolar",
      "Portal do aluno, professor e responsável",
      "Automação de processos administrativos",
      "Gestão financeira e controle de mensalidades",
      "Relatórios gerenciais automatizados",
      "Comunicação integrada entre escola e família",
      "Controle de documentos e histórico escolar",
      "Integração entre módulos e sistemas institucionais"
    ]
  },
  {
    icon: BarChart3,
    title: "Dados e Inteligência Educacional",
    desc: "Soluções de análise, indicadores e visualização de dados para gestão, monitoramento e planejamento educacional.",
    longText: `Transformamos dados educacionais em informações estratégicas para apoiar o planejamento, o monitoramento e a tomada de decisões de instituições de ensino e órgãos gestores. Por meio de ferramentas de Business Intelligence (BI), dashboards interativos e sistemas de análise, desenvolvemos soluções capazes de reunir, organizar e apresentar informações relevantes sobre a realidade educacional.

    As ferramentas permitem acompanhar indicadores de frequência, desempenho acadêmico, participação, aprovação, reprovação e evolução da aprendizagem. Também possibilitam a identificação de padrões, tendências e situações que demandam atenção, como possíveis riscos de evasão escolar e dificuldades no desenvolvimento dos estudantes.

    Com a integração de diferentes bases de dados, relatórios automatizados e visualizações gerenciais, gestores e equipes técnicas podem acompanhar resultados de maneira mais clara e eficiente. Essas informações contribuem para identificar necessidades, avaliar políticas e estratégias educacionais, direcionar investimentos e desenvolver ações fundamentadas em evidências.`,
    features: [
      "Dashboards gerenciais e indicadores educacionais",
      "Monitoramento de desempenho em tempo real",
      "Análise de frequência e participação dos estudantes",
      "Identificação de riscos de evasão escolar",
      "Relatórios automatizados e personalizados",
      "Business Intelligence (BI) aplicado à educação",
      "Integração e consolidação de bases de dados",
      "Análise preditiva de resultados educacionais",
      "Visualização interativa de indicadores",
      "Apoio à tomada de decisão baseada em evidências"
    ]
  },
  {
    icon: Shield,
    title: "Conteúdos e Recursos Educacionais Digitais",
    desc: "Desenvolvimento de materiais, jogos, simuladores e experiências digitais de aprendizagem, com foco em interatividade e inovação pedagógica.",
    longText: `Desenvolvemos conteúdos e recursos educacionais digitais destinados a enriquecer os processos de ensino e aprendizagem por meio da tecnologia. Nossa atuação contempla a produção de materiais didáticos interativos, objetos digitais de aprendizagem, jogos educativos, simuladores, livros digitais e conteúdos multimídia, planejados de acordo com os objetivos pedagógicos e as necessidades dos públicos atendidos.

    As soluções buscam tornar a aprendizagem mais dinâmica, participativa e acessível, utilizando diferentes formatos e recursos tecnológicos para estimular o interesse, a experimentação e a construção do conhecimento. Os materiais podem ser aplicados em diferentes etapas e modalidades de ensino, tanto em ambientes presenciais quanto em plataformas digitais.

    Também exploramos tecnologias como realidade aumentada, realidade virtual e laboratórios virtuais para criar experiências imersivas e ampliar as possibilidades de aprendizagem. Os conteúdos podem incorporar princípios de acessibilidade, interatividade e adequação curricular, incluindo alinhamento às diretrizes da Base Nacional Comum Curricular (BNCC), conforme os objetivos de cada projeto.`,
    features: [
      "Produção de objetos digitais de aprendizagem (ODA)",
      "Desenvolvimento de jogos educativos",
      "Simuladores e laboratórios virtuais",
      "Recursos de realidade aumentada e virtual",
      "Videoaulas e conteúdos multimídia interativos",
      "Livros digitais e materiais didáticos interativos",
      "Recursos de aprendizagem adaptativa",
      "Conteúdos acessíveis e inclusivos",
      "Desenvolvimento de experiências imersivas",
      "Adequação às diretrizes curriculares e à BNCC"
    ]
  },
];

export default function SolucoesPage() {
  const [selectedSolution, setSelectedSolution] = useState<typeof solutions[0] | null>(null);

  // Estado e referência para controlar a lógica da lâmpada de scroll
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Limpa o timeout caso o modal seja fechado
  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, [selectedSolution]);

  const handleScroll = () => {
    setIsScrolling(true);

    // Reseta o timer a cada movimento de scroll
    if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);

    // Apaga a lâmpada 300ms após o scroll parar
    scrollTimeoutRef.current = setTimeout(() => {
      setIsScrolling(false);
    }, 300);
  };

  const getWhatsAppLink = (solutionTitle: string) => {
    const phoneNumber = "5584999917871";
    const message = `Olá, Inside Educ! Gostaria de implementar a solução de ${solutionTitle}.`;
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <PageLayout>
      <section className="min-h-screen py-20 lg:py-24 px-4 sm:px-6 relative overflow-hidden">
        <CircuitLines />

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Hero */}
          <AnimatedSection>
            <div className="relative rounded-3xl overflow-hidden mb-20 group">
              <img src={techSolucoes} alt="Soluções tecnológicas" loading="lazy" width={800} height={600} className="w-full h-64 sm:h-80 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h1 className="text-3xl sm:text-5xl font-heading font-bold">
                  Nossas <span className="text-primary text-glow">Soluções</span>
                </h1>
              </div>
            </div>
          </AnimatedSection>

          {/* Grid de Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 [&>*]:h-full [&>*>*]:h-full">
            {solutions.map((s, i) => {
              const Icon = s.icon;
              return (
                <AnimatedSection key={s.title} delay={i * 0.08}>
                  <div onClick={() => setSelectedSolution(s)} className="cursor-pointer h-full group">
                    <HolographicCard>
                      <div className="p-7 flex flex-col h-full min-h-[320px]">
                        <div className="flex items-center justify-between mb-5 flex-shrink-0">
                          <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 group-hover:box-glow transition-all duration-500">
                            <Icon className="w-6 h-6 text-primary" />
                          </div>
                        </div>

                        <h3 className="text-lg font-heading font-bold mb-2 flex-shrink-0">{s.title}</h3>

                        <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-grow">{s.desc}</p>

                        <div className="flex items-center gap-1 text-xs font-semibold text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 mt-auto flex-shrink-0">
                          <span className="font-mono">SAIBA MAIS</span> <ArrowRight className="w-3 h-3" />
                        </div>
                      </div>
                    </HolographicCard>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modal Futurista de Detalhes com Scroll e Lâmpada */}
      <AnimatePresence>
        {selectedSolution && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSolution(null)}
              className="absolute inset-0 bg-background/80 backdrop-blur-md cursor-pointer"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-2xl z-10"
            >
              <HolographicCard className="!bg-background/95 border-primary/30 box-glow overflow-hidden relative">

                {/* Lâmpada Indicadora de Scroll (Fica no canto superior direito do card) */}
                <div className="absolute top-6 right-16 z-30 pointer-events-none flex items-center gap-2">
                  <span className={`text-[10px] font-mono transition-opacity duration-300 ${isScrolling ? 'opacity-100 text-yellow-400' : 'opacity-0'}`}>
                    LENDO...
                  </span>
                  <Lightbulb
                    className={`w-6 h-6 transition-all duration-300 ${
                      isScrolling
                        ? 'text-yellow-400 drop-shadow-[0_0_12px_rgba(250,204,21,0.9)] scale-110'
                        : 'text-muted-foreground/30 scale-100'
                    }`}
                  />
                </div>

                <button
                  onClick={() => setSelectedSolution(null)}
                  className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-primary transition-colors z-20 bg-background/50 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Container de conteúdo rolável (Scroll) */}
                <div
                  onScroll={handleScroll}
                  className="p-8 sm:p-10 relative overflow-y-auto max-h-[75vh] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-white/5 [&::-webkit-scrollbar-thumb]:bg-primary/30 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-primary/50 transition-colors pr-4"
                >
                  <div className="absolute top-0 left-0 right-0 h-32 opacity-20 pointer-events-none">
                    <CircuitLines />
                  </div>

                  <div className="relative z-10 flex flex-col gap-6">
                    <div className="flex items-center gap-4 pr-16">
                      {/* pr-16 para não encostar na lâmpada/fechar */}
                      <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center box-glow shrink-0">
                        {selectedSolution.icon && <selectedSolution.icon className="w-8 h-8 text-primary" />}
                      </div>
                      <div>
                        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-glow">
                          {selectedSolution.title}
                        </h2>
                      </div>
                    </div>

                    {/* Descrição Curta Original */}
                    <p className="text-lg text-primary/90 font-medium leading-relaxed">
                      {selectedSolution.desc}
                    </p>

                    <div className="space-y-4 mt-2">
                      <h4 className="text-sm font-mono text-primary uppercase tracking-wider">Principais Recursos</h4>
                      <ul className="grid sm:grid-cols-2 gap-3">
                        {selectedSolution.features?.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground bg-white/5 p-3 rounded-lg border border-white/5 hover:border-primary/20 transition-colors">
                            <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Texto longo específico de cada solução */}
                    <div className="mt-4 pt-6 border-t border-white/10">
                      <h4 className="text-sm font-mono text-primary uppercase tracking-wider mb-4">Detalhes da Abordagem</h4>
                      <p className="text-base text-muted-foreground leading-relaxed whitespace-pre-line">
                        {selectedSolution.longText}
                      </p>
                    </div>

                    <a
                      href={getWhatsAppLink(selectedSolution.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 w-full sm:w-auto self-start px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2 sticky bottom-0 shadow-lg shadow-primary/20"
                    >
                      IMPLEMENTAR SOLUÇÃO <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </HolographicCard>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageLayout>
  );
}
