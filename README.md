# Jeffrey LEE｜ゲームプログラマー ポートフォリオ

リイショウケツ（Jeffrey LEE）のゲーム制作実績を紹介するポートフォリオです。Unity・C#を中心に、個人制作、ハッカソン、企業連携プロジェクトに取り組んでいます。

作品ごとに、ゲームの概要、私の担当範囲、開発中の課題と解決方法、コードサンプルを掲載しています。

**[ポートフォリオを見る](https://0jeffrey017.github.io/profile_html/)** · **[作品一覧](https://0jeffrey017.github.io/profile_html/games.html)** · **[連絡先](https://0jeffrey017.github.io/profile_html/contact.html)**

## 代表作品

### 廻り月（Crescent_Moon）

[『廻り月』の紹介動画を見る（YouTube）](https://www.youtube.com/watch?v=TF2MForR6G0)

**東京ゲームショウ2026出展｜9人チーム｜制作期間：5か月｜Windows向け**

月が照らす異世界の回廊から脱出を目指す2D探索アクションです。月を見上げることで、プレイヤーの現在位置をもとにマップが再生成されます。

プランナー3人・プログラマー1人・2Dデザイナー5人で制作しました。プログラマーリーダーとして、以下を担当しました。

- [非同期ステートマシン（FSM）](Scripts/CrescentMoon_GameStateMachine.cs)で遷移要求をキューから一つずつ取り出し、終了処理と開始処理が重なるのを防ぎました。
- [月イベントに連動するマップ再生成](Scripts/CrescentMoon_MapPresenter.cs)では、表示の更新を待って経路やアイテムの配置を更新します。
- VContainerによる依存関係の構成、R3・UniTaskによるシステム間のイベント連携
- Addressablesによるアセット読み込みと初期化フロー

使用技術：Unity 6000.3 / C# / VContainer / R3 / UniTask / Addressables / NavMesh2D

[作品詳細・コード解説](https://0jeffrey017.github.io/profile_html/games/Crescent_Moon.html) · [ゲームをダウンロード（Google Drive）](https://drive.google.com/file/d/104uoYHInbPZnVooUKUsclEOVSfv-0T6D/view?usp=sharing) · [ゲームマニュアル](assets/廻り月_ゲームマニュアル.html)

### グレート-O-カーンの侵略物語

**企業連携プロジェクト｜全7チーム中2位（準優勝）｜8人チーム｜制作期間：4か月**

新日本プロレス所属選手を題材にしたランゲームです。プランナー1人、プログラマー5人、2D・3Dデザイナー各1人で制作しました。プログラマーリーダーとして、ゲーム全体の設計、進行管理、入力制御、マップ生成を担当しました。

- [ゲーム進行の制御](Scripts/RunGameScript_01.cs)では、各状態の開始・実行・終了を分け、UniTaskで処理の完了を待って次の状態に進みます。
- [UIの更新](Scripts/RunGameScript_02.cs)では、コイン数やライフの変化をPresenterで受け取り、ゲームのロジックと画面表示を分けました。

使用技術：Unity 2022.3 / C# / UniRx / UniTask / New Input System / FSM / MVP

[作品詳細・コード解説](https://0jeffrey017.github.io/profile_html/games/GreatOKhanInvasion.html) · [公開ゲーム（新日本プロレス公式サイト）](https://www.njpw.co.jp/games/great-o-khan/)

## ハッカソン作品

### Pass The Baton

**プログラマー5人｜制作期間：1か月**

過去の自分を足場として活用する2Dパズルアクションです。ゲーム全体のアーキテクチャ設計と進行管理を担当し、VContainerとFSMによるフロー制御、EventBusによるリスポーン・エフェクトの連携に取り組みました。

[作品詳細・コード解説](https://0jeffrey017.github.io/profile_html/games/PassTheBaton.html) · [ブラウザでプレイ](https://0jeffrey017.github.io/WebGLGames_01/5_PassTheBaton)

## 技術経験

[Engineering / 設計とコード](engineering.html)では、マップ生成、状態遷移、DI・MVP、アイテム設計、並列計算、オブジェクトの再利用を紹介しています。各テーマを「考えたこと」「設計・実装」「コードの着眼点」と処理の流れで説明し、コード抜粋と作品詳細へつなげています。

- **設計・システム連携：** FSM、MVP、依存性注入、イベント通知、ScriptableObjectによるデータ管理
- **非同期・リアクティブ処理：** UniTask、R3、UniRxを用いた進行制御と状態通知
- **性能改善の取り組み：** ObjectPoolによるオブジェクト再利用、C# Job System・Burst Compilerの検証
- **チーム制作：** 他職種との仕様調整、タスク分担、Git・GitHubを使った共同開発

## コード・実績の確認について

各作品の詳細ページでは「概要」「課題と対応」「コード」のタブから、担当内容と実装例をご覧いただけます。[Scripts](Scripts/)にも、担当した実装の一部をコードサンプルとして掲載しています。

このリポジトリにはサイト用の素材とコード抜粋を掲載しています。ゲーム本体のビルドに必要なUnityプロジェクトは含まれていません。

[経歴・資格](https://0jeffrey017.github.io/profile_html/background.html) · [履歴書](https://0jeffrey017.github.io/profile_html/Resume/Resume.html) · [GitHub](https://github.com/0jeffrey017) · [お問い合わせ](https://0jeffrey017.github.io/profile_html/contact.html)
