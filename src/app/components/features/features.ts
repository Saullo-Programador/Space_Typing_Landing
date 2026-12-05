import { Component } from '@angular/core';
import { RevealDirective } from '../../core/reveal.directive';

type FeatureIcon = 'keyboard' | 'chart' | 'ship' | 'gauge' | 'trophy' | 'shield';

interface Feature {
  icon: FeatureIcon;
  title: string;
  description: string;
  tag: string;
}

@Component({
  selector: 'app-features',
  imports: [RevealDirective],
  templateUrl: './features.html',
  styleUrl: './features.css',
})
export class Features {
  readonly features: Feature[] = [
    {
      icon: 'keyboard',
      title: 'Digitação é a arma',
      description:
        'Sem mouse durante a batalha. Cada letra é um disparo: digite a palavra completa para destruir a nave inimiga antes que ela alcance você.',
      tag: 'Controle total pelo teclado',
    },
    {
      icon: 'chart',
      title: 'Progressão de verdade',
      description:
        'De palavras de 2 letras a desafios de 11 letras. Mais inimigos, mais velocidade e novas mecânicas a cada fase concluída.',
      tag: '5+ fases com dificuldade crescente',
    },
    {
      icon: 'ship',
      title: 'Naves com personalidade',
      description:
        'Resistentes, médias, difíceis e avançadas se dividem em fragmentos quando explodem. Cada tipo exige uma nova estratégia.',
      tag: '6 tipos de inimigos',
    },
    {
      icon: 'gauge',
      title: 'Métricas que importam',
      description:
        'Precisão, palavras por minuto, erros, combo e pontuação. Ao final de cada partida, veja exatamente onde você pode melhorar.',
      tag: 'Relatório de desempenho',
    },
    {
      icon: 'trophy',
      title: 'Ranking local',
      description:
        'Dispute com a turma no mesmo computador. Maior pontuação e maior progressão ficam salvas, mesmo depois de fechar o jogo.',
      tag: 'Recordes no seu PC',
    },
    {
      icon: 'shield',
      title: 'Offline e privado',
      description:
        'Sem internet, sem anúncios e sem contas na nuvem. Cadastro e senhas ficam em um banco SQLite local, na pasta que você escolher.',
      tag: 'Seus dados, suas regras',
    },
  ];
}
