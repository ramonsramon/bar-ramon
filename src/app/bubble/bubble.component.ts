import { Component, Input, ChangeDetectionStrategy } from "@angular/core"

@Component({
    selector: "bubble",
    standalone: true,
    templateUrl: "./bubble.component.html",
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ["./bubble.component.css"],
})
export class BubbleComponent {}
