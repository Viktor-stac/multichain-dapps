# Лабораторная работа №7 — Multichain dApps
Приложение на Next.js, TypeScript и viem позволяет подключить кошелёк, узнать баланс в Wei, отправить ETH и прочитать два контракта в Sepolia. Самостоятельная часть работы — компонент USDC, который переводит значение totalSupply в единицы токена с учётом decimals.

## Проверка с чистой установки

Рекомендуемая версия — Node.js 24 с npm. Выполните в терминале:

```sh
git clone https://github.com/Viktor-stac/multichain-dapps.git
cd multichain-dapps
npm ci
npm run lint
npm test
npm run test:sepolia
npm run build
npm start
```

Откройте http://localhost:3000. Для разработки используйте `npm run dev` вместо сборки и запуска готовой версии.

| Команда | Ожидаемый результат |
| --- | --- |
| `npm test` | Ganache подтверждает перевод 5 Gwei. Баланс получателя увеличивается ровно на 5 000 000 000 Wei. |
| `npm run test:sepolia` | Два сообщения PASS для RubberDuckERC721 (RUD) и USDC. Нужен доступ к публичному RPC. Запросы только читают данные. |
| `npm run build` | Next.js проверяет типы и собирает страницу / и служебную страницу 404. |

Владелец NFT и общий выпуск USDC могут изменяться. Тест проверяет формат адреса и положительный выпуск. Если публичный RPC временно недоступен, локальный тест можно выполнить независимо.

## Файлы проекта

- [client.ts](app/client.ts) создаёт клиентов viem и проверяет сеть кошелька.
- [walletComponent.tsx](app/walletComponent.tsx) и [transactionComponent.tsx](app/transactionComponent.tsx) показывают баланс и квитанцию перевода.
- [tokenComponent.tsx](app/tokenComponent.tsx) вызывает name, symbol и ownerOf у [ERC-721](https://sepolia.etherscan.io/address/0xae2a37b60b7af7fcca8167df617f82a34f22719c).
- [usdcComponent.tsx](app/usdcComponent.tsx) запрашивает name, symbol, decimals и totalSupply у [USDC](https://sepolia.etherscan.io/address/0x1c7d4b196cb0c7b01d743fbc6116a902379c7238).
- [abi.ts](app/abi.ts) содержит адреса и ABI для приложения и теста Sepolia.

Локальный тест проверяет перевод 5 Gwei в Ganache. В Sepolia через приложение и MetaMask выполнен перевод 1 000 000 Gwei (0,001 Sepolia ETH) между двумя тестовыми аккаунтами. Квитанция вернула статус `success`.
В Node 24 Ganache может вывести предупреждение µWS и перейти на реализацию JS.

## Sepolia (11155111)

Без кошелька нажмите «Проверить владельца» для NFT №1 и «Узнать объём выпуска».
Адреса контрактов и минимальные ABI находятся в app/abi.ts.
Для перевода выберите Sepolia также в MetaMask, подключите тестовый аккаунт
с тестовыми ETH, укажите другой свой тестовый адрес, сумму 1000000 Gwei и подтвердите
операцию. Проверьте статус success и хеш на https://sepolia.etherscan.io/.
Обновите баланс кнопкой подключения. Комиссию дополнительно платит отправитель.

## Localhost (1337)

В отдельном терминале выполните npm run local. Добавьте в тестовый профиль
кошелька сеть http://127.0.0.1:8545 с ID 1337 и символом ETH.
Используйте только временные аккаунты Ganache из локального терминала.
Выберите Localhost в приложении и в кошельке. Отправьте 5 Gwei со счёта 0
на счёт 1. Не используйте ключи Ganache в публичных сетях.
npm test запускает отдельную временную сеть и проверяет изменение баланса
получателя без расширения. В этой сети нет контрактов Sepolia.
