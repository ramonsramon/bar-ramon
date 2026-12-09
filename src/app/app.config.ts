import { provideHttpClient, withFetch } from "@angular/common/http"
import { isPlatformBrowser } from "@angular/common"
import { BarRamonService } from "./bar-ramon.service"
import {
    FirebaseApp,
    getApp,
    getApps,
    initializeApp,
    provideFirebaseApp,
} from "@angular/fire/app"
import { environment } from "../environments/environment"
import {
    getFirestore,
    initializeFirestore,
    provideFirestore,
} from "@angular/fire/firestore"
import { persistentLocalCache } from "firebase/firestore"
import { provideAnalytics } from "@angular/fire/analytics"
import { getAnalytics } from "firebase/analytics"
import { provideAuth } from "@angular/fire/auth"
import { getAuth } from "firebase/auth"
import { provideAnimations } from "@angular/platform-browser/animations"
import {
    ApplicationConfig,
    PLATFORM_ID,
    importProvidersFrom,
    isDevMode,
} from "@angular/core"
import { ServiceWorkerModule } from "@angular/service-worker"
import { provideRouter } from "@angular/router"
import { routes } from "./app.routes"
import { provideClientHydration, withNoIncrementalHydration } from "@angular/platform-browser"

export const appConfig: ApplicationConfig = {
    providers: [
        BarRamonService,
        provideHttpClient(withFetch()),
        provideClientHydration(withNoIncrementalHydration()),
        provideFirebaseApp(() =>
            getApps().length ? getApp() : initializeApp(environment.firebase)
        ),
        provideFirestore((injector) => {
            const platformId = injector.get(PLATFORM_ID)
            const app = injector.get(FirebaseApp)

            if (isPlatformBrowser(platformId)) {
                return initializeFirestore(
                    app,
                    { localCache: persistentLocalCache({}) },
                    environment.databaseId
                )
            }

            return getFirestore(app, environment.databaseId)
        }),
        provideAnalytics(() => getAnalytics()),
        provideAuth(() => getAuth()),
        provideAnimations(),
        importProvidersFrom(
            ServiceWorkerModule.register("ngsw-worker.js", {
                enabled: !isDevMode(),
                // Register the ServiceWorker as soon as the application is stable
                // or after 30 seconds (whichever comes first).
                registrationStrategy: "registerWhenStable:30000",
            })
        ),
        provideRouter(routes),
    ],
}
