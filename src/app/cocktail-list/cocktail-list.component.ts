import { Component, Input, ChangeDetectionStrategy } from "@angular/core"
import { Cocktail } from "../models/cocktail"
import { CocktailCardComponent } from "../cocktail-card/cocktail-card.component"

@Component({
    selector: "cocktail-list",
    imports: [CocktailCardComponent],
    templateUrl: "./cocktail-list.component.html",
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ["./cocktail-list.component.css"]
})
export class CocktailListComponent {
    @Input({ required: true }) cocktails: Cocktail[] | null = []
}
