Cyrillic subsets of Monaspace Xenon and Neon (variable, v1.400), used only
for Cyrillic text: the Monaspace v1.101 webfonts that home.css loads from
jsDelivr have no Cyrillic, and jsDelivr can't serve v1.2+ (package too big).

Made from monaspace-webfont-variable-v1.400.zip (github.com/githubnext/monaspace):

    pyftsubset "Monaspace Xenon Var.woff2" --unicodes="U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116" \
      --layout-features='*' --flavor=woff2 --output-file=GKMonoCyrillic-Xenon-Var.woff2
    (same for Neon)

Monaspace is licensed under the SIL Open Font License 1.1 (LICENSE.txt) with
the Reserved Font Name "Monaspace". Subsetting is a modification, so the
font's internal names were changed to "GK Mono Cyrillic". The CSS family
names are only aliases.
