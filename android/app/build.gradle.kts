plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.spotless)
}

spotless {
    kotlin {
        target("src/*/kotlin/**/*.kt")
        ktfmt(libs.versions.ktfmt.get()).kotlinlangStyle()
    }
    kotlinGradle {
        target("*.gradle.kts")
        ktfmt(libs.versions.ktfmt.get()).kotlinlangStyle()
    }
}

val openWith = providers.gradleProperty("funkelei.open").get()

require(openWith in listOf("file", "loader")) { "funkelei.open must be file or loader" }

// The release workflow sets these, see .github/workflows/android-release.yml.
val release = providers.environmentVariable("FUNKELEI_VERSION").getOrElse("0.1.0")
val keystore = providers.environmentVariable("FUNKELEI_KEYSTORE_FILE").orNull

val (major, minor, patch) = release.split(".").map { it.toInt() }

android {
    namespace = "at.stefl.funkelei"
    compileSdk = 37

    defaultConfig {
        applicationId = "at.stefl.funkelei"
        minSdk = 28
        targetSdk = 37
        versionCode = major * 10000 + minor * 100 + patch
        versionName = release
        buildConfigField("boolean", "USE_LOADER", (openWith == "loader").toString())
    }

    // The game itself: the same files as on the web.
    sourceSets.getByName("main").assets.srcDir(rootDir.resolve("../web"))

    // German and English in the language settings of the app.
    androidResources { generateLocaleConfig = true }

    signingConfigs {
        if (keystore != null)
            create("release") {
                storeFile = file(keystore)
                storePassword = providers.environmentVariable("FUNKELEI_KEYSTORE_PASSWORD").get()
                keyAlias = providers.environmentVariable("FUNKELEI_KEY_ALIAS").get()
                keyPassword = providers.environmentVariable("FUNKELEI_KEY_PASSWORD").get()
            }
    }

    buildTypes {
        release {
            if (keystore != null) signingConfig = signingConfigs.getByName("release")
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"))
        }
    }

    buildFeatures { buildConfig = true }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    lint {
        abortOnError = true
        warningsAsErrors = true
        // A newer dependency or Gradle is not a defect of this code.
        disable += "GradleDependency"
        disable += "NewerVersionAvailable"
        disable += "AndroidGradlePluginVersion"
    }
}

dependencies {
    implementation(libs.androidx.activity)
    implementation(libs.androidx.core)
    implementation(libs.androidx.webkit)
}
