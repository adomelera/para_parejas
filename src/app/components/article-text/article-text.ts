import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ArticleSpan } from '../../models/article.models';

/** Pinta un texto con negritas, cursivas y enlaces internos, sin innerHTML. */
@Component({
  selector: 'app-article-text',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `@for (span of spans(); track $index) {@if (span.href) {<a
      [routerLink]="span.href"
      class="text-secondary underline decoration-secondary/30 underline-offset-2 transition-colors hover:decoration-secondary"
      >{{ span.text }}</a
    >} @else if (span.bold) {<strong class="font-semibold text-neutral-dark">{{ span.text }}</strong>} @else if (span.italic) {<em class="italic">{{ span.text }}</em>} @else {<span>{{ span.text }}</span>}}`
})
export class ArticleTextComponent {
  readonly spans = input.required<ArticleSpan[]>();
}
