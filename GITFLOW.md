# Gitflow (AppScope)

## Ветки

| Ветка | Назначение |
| --- | --- |
| `main` | прод: только то, что можно выкладывать на appscope.ru |
| `develop` | интеграция следующего релиза |
| `feature/*` | фичи и правки от `develop` |
| `release/*` | стабилизация релиза → merge в `main` и `develop` |
| `hotfix/*` | срочный фикс от `main` |

## Рабочий цикл

```bash
git checkout develop
git pull
git checkout -b feature/short-name
# …работа…
git push -u origin HEAD
# PR: feature/* → develop
```

Релиз:

```bash
git checkout develop
git checkout -b release/x.y.z
# правки версии/README при необходимости
# PR: release/* → main, затем merge main → develop
git tag -a vX.Y.Z -m "release x.y.z"
git push origin vX.Y.Z
```

Hotfix:

```bash
git checkout main
git checkout -b hotfix/short-name
# PR → main, затем cherry-pick/merge в develop
```

## Правила

- В `main` только через PR.
- Секреты не коммитить.
- CI (lint + build + audit) должен быть зелёным.
