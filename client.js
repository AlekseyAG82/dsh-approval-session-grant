window.__ModuleLoader__.load({
  id: '@local/approval-session-grant',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const NS = 'approval-session-grant';
    /** Profile entry id, which is also the settings namespace of this bundle. */
    const ENTRY = 'approval-session-grant';
    const FULL_ACCESS = 'danger-full-access';
    /** Tools whose approval is about files or a shell, so full access is what the user means. */
    const FILE_TOOLS = ['bash', 'pwsh', 'write', 'edit', 'read', 'apply_patch', 'glob', 'grep'];

    const DEFAULTS = {
      language: 'auto',
      sessionOptionScope: 'file-tools',
      hint: 'tooltip',
      fallbackOnError: true,
    };

    const DICT = {
      ru: {
        waiting: 'Ожидание одобрения',
        escalation: 'Инструмент {toolName} запрашивает привилегированное выполнение',
        reject: 'Отклонить',
        allowOnce: 'Разрешить один раз',
        allowSession: 'Дать доступ в рамках этой сессии',
        sessionNote: 'Полный доступ к файлам до конца этой сессии — дальнейшие запросы не появятся.',
        failure: 'Не удалось выдать доступ на сессию: {message}',
        settingsTitle: 'Подтверждение доступа',
        settingsNote: 'Что показывает окно подтверждения, когда агенту нужны права шире текущих.',
        language: 'Язык плагина',
        languageAuto: 'Как в DSH',
        languageRu: 'Русский',
        languageEn: 'English',
        scope: 'Разрешение на полный доступ в чате',
        scopeFileTools: 'Только файловые и оболочечные запросы',
        scopeAll: 'Любые запросы подтверждения',
        hintLabel: 'Пояснение о доступе',
        hintInline: 'Строкой в карточке',
        hintTooltip: 'Во всплывающей подсказке',
        hintHidden: 'Скрыть',
        fallback: 'При сбое карточки возвращать штатное окно DSH',
        fallbackNote: 'Выключено — при сбое показывается резервная карточка с двумя кнопками.',
        saveFailed: 'Не удалось сохранить настройку',
        unavailable: 'Настройки недоступны: DSH не отдаёт конфигурацию этого плагина.',
      },
      en: {
        waiting: 'Waiting for approval',
        escalation: 'Tool {toolName} requests privileged execution',
        reject: 'Reject',
        allowOnce: 'Allow once',
        allowSession: 'Allow for this session',
        sessionNote: 'Full file access until this session ends — no further prompts appear.',
        failure: 'Could not grant session access: {message}',
        settingsTitle: 'Access approvals',
        settingsNote: 'What the approval prompt offers when the agent needs wider access than the session allows.',
        language: 'Plugin language',
        languageAuto: 'Same as DSH',
        languageRu: 'Русский',
        languageEn: 'English',
        scope: 'Full access in this chat',
        scopeFileTools: 'File and shell requests only',
        scopeAll: 'Every approval request',
        hintLabel: 'Access explanation',
        hintInline: 'As a line in the card',
        hintTooltip: 'As a tooltip',
        hintHidden: 'Hidden',
        fallback: 'Hand a failing card back to the DSH approval panel',
        fallbackNote: 'Off — a fallback card with two buttons is shown instead.',
        saveFailed: 'Could not save the setting',
        unavailable: 'Settings are unavailable: DSH does not serve this plugin configuration.',
      },
    };

    const CSS = `
.asg-root { display: flex; flex-direction: column; align-items: center; padding: 8px calc(var(--dsh-composer-side-clearance, 0px) + 16px) 12px; }
.asg-card { overflow: hidden; width: 100%; max-width: var(--dsh-chat-content-width, 820px); border: 1px solid var(--dsw-alias-state-warn-secondary, #b8860b); border-radius: var(--dsw-radius-xl, 16px); background: var(--dsw-specific-input-major, #1e1e1e); box-shadow: var(--dsw-shadow-lv2, 0 8px 24px rgba(0, 0, 0, .35)); }
.asg-strip { display: flex; align-items: center; gap: 8px; padding: 10px 16px; background: var(--dsw-alias-state-warn-tertiary, rgba(255, 255, 255, .06)); color: var(--dsw-alias-state-warn-primary, #e0b341); font-size: 13px; line-height: 18px; }
.asg-body { display: flex; flex-direction: column; gap: 6px; box-sizing: border-box; max-height: var(--dsh-composer-text-max-height, 40vh); overflow-y: auto; padding: 12px 16px 0; }
.asg-headline { color: var(--dsw-alias-label-primary, #ececec); font-size: 15px; font-weight: 500; line-height: 24px; }
.asg-description { margin: 0; color: var(--dsw-alias-label-secondary, #b3b3b3); font-size: 13px; line-height: 20px; }
.asg-error { margin: 0; color: var(--dsw-alias-state-error-primary, #ff6b6b); font-size: 13px; line-height: 20px; }
.asg-actions { display: flex; justify-content: flex-end; flex-wrap: wrap; gap: 8px; padding: 14px 16px; }
.asg-btn { font: inherit; font-size: 13px; line-height: 20px; padding: 6px 14px; border-radius: var(--dsw-radius-m, 10px); border: 1px solid var(--dsw-alias-border-l2, rgba(255, 255, 255, .22)); background: transparent; color: var(--dsw-alias-label-primary, #ececec); cursor: pointer; }
.asg-btn:disabled { opacity: .55; cursor: default; }
.asg-btn--primary { border-color: transparent; background: var(--dsw-alias-label-primary, #ececec); color: var(--dsw-specific-input-major, #1e1e1e); font-weight: 500; }
.asg-btn--reject:hover:not(:disabled) { border-color: var(--dsw-alias-state-error-primary, #ff6b6b); color: var(--dsw-alias-state-error-primary, #ff6b6b); }
.asg-btn:not(.asg-btn--primary):hover:not(:disabled) { background: var(--dsw-alias-interactive-bg-hover, rgba(255, 255, 255, .06)); }
.asg-settings { display: flex; flex-direction: column; gap: 10px; padding: 4px 0; }
.asg-settings-title { color: var(--dsw-alias-label-primary, #ececec); font-size: 14px; font-weight: 500; line-height: 20px; }
.asg-settings-note { margin: 0; color: var(--dsw-alias-label-tertiary, #8a8a8a); font-size: 12px; line-height: 18px; }
.asg-settings-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 28px; }
.asg-settings-label { color: var(--dsw-alias-label-primary, #ececec); font-size: 13px; line-height: 20px; }
.asg-settings-help { color: var(--dsw-alias-label-tertiary, #8a8a8a); font-size: 12px; line-height: 18px; }
.asg-settings select { font: inherit; font-size: 13px; color: var(--dsw-alias-label-primary, #ececec); background: var(--dsw-specific-input-major, #1e1e1e); border: 1px solid var(--dsw-alias-border-l2, rgba(255, 255, 255, .22)); border-radius: var(--dsw-radius-m, 10px); padding: 4px 8px; }
.asg-settings select:disabled { opacity: .55; }
.asg-settings input[type="checkbox"] { width: 16px; height: 16px; }
.asg-settings-error { color: var(--dsw-alias-state-error-primary, #ff6b6b); font-size: 12px; line-height: 18px; }
`;

    /** Fill `{name}` placeholders. */
    function format(template, params) {
      return template.replace(/\{(\w+)\}/g, (match, key) => (params[key] === undefined ? match : String(params[key])));
    }

    /** Subscribe a component to a snapshot source. */
    function useSnapshot(source) {
      const [snapshot, setSnapshot] = React.useState(() => (source === undefined || source === null ? null : source.getSnapshot()));
      React.useEffect(() => {
        if (source === undefined || source === null || typeof source.subscribe !== 'function') return undefined;
        setSnapshot(source.getSnapshot());
        return source.subscribe(() => { setSnapshot(source.getSnapshot()); });
      }, [source]);
      return snapshot;
    }

    /** The active DSH interface language, kept current. */
    function useActiveLocale(ctx) {
      const read = () => {
        try {
          return ctx.locale.getLocale().active;
        } catch {
          return 'en';
        }
      };
      const [active, setActive] = React.useState(read);
      React.useEffect(() => {
        if (typeof ctx.locale.subscribe !== 'function') return undefined;
        return ctx.locale.subscribe(() => { setActive(read()); });
      }, [ctx]);
      return active;
    }

    /** Volatile Config fields arrive as references; read the value behind one. */
    function readValue(value) {
      return value !== null && typeof value === 'object' && typeof value.get === 'function' ? value.get() : value;
    }

    /** Effective settings: the host form over the built-in defaults. */
    function useSettings(form) {
      const snapshot = useSnapshot(form);
      const raw = snapshot !== undefined && snapshot !== null && snapshot.value !== undefined && snapshot.value !== null
        ? snapshot.value
        : {};
      const merged = { ...DEFAULTS };
      for (const key of Object.keys(DEFAULTS)) {
        const value = readValue(raw[key]);
        if (value !== undefined && value !== null) merged[key] = value;
      }
      return { settings: merged, snapshot };
    }

    /** Copy for the resolved language. */
    function useCopy(ctx, settings) {
      const active = useActiveLocale(ctx);
      const picked = settings.language === 'ru' || settings.language === 'en'
        ? settings.language
        : (active === 'ru' ? 'ru' : 'en');
      return { copy: DICT[picked] ?? DICT.en, language: picked };
    }

    /** The three-button approval card. */
    function ApprovalCard(props) {
      const approval = props.matched;
      const { settings } = useSettings(props.form);
      const { copy } = useCopy(props.ctx, settings);
      const [answered, setAnswered] = React.useState(false);
      const [failure, setFailure] = React.useState(null);
      const waiting = React.useRef(false);
      const mounted = React.useRef(true);

      React.useEffect(() => () => { mounted.current = false; }, []);

      const send = (action) => {
        if (waiting.current || !approval.answerable) return;
        waiting.current = true;
        setAnswered(true);
        Promise.resolve().then(action).catch((error) => {
          if (!mounted.current) return;
          waiting.current = false;
          setAnswered(false);
          setFailure(error && error.message ? error.message : String(error));
        });
      };

      const reject = () => { send(() => approval.answer('rejected')); };
      const allowOnce = () => { send(() => approval.answer('allowed-once')); };
      const allowSession = () => {
        send(async () => {
          await approval.answer('allowed-once');
          const binding = props.ctx.sessions.binding(approval.sessionId);
          if (binding === undefined || binding === null) throw new Error('session is not materialized yet');
          const result = await binding.session.command('/permission ' + FULL_ACCESS);
          if (result === undefined || result === null || result.ok !== true) {
            const detail = result && result.error ? (result.error.message || result.error.code) : 'unknown error';
            throw new Error(detail);
          }
          if (result.value === undefined || result.value.matched !== true) {
            throw new Error('the host offers no /permission command');
          }
        });
      };

      const toolName = typeof approval.toolName === 'string' ? approval.toolName : '';
      const showsSession = settings.sessionOptionScope === 'all' || FILE_TOOLS.includes(toolName);
      const title = approval.displayReason !== undefined && approval.displayReason !== null
        ? props.ctx.locale.resolveText(approval.displayReason)
        : approval.reason !== undefined && approval.reason !== null
          ? approval.reason
          : format(copy.escalation, { toolName });

      return h('div', { className: 'asg-root' },
        h('style', null, CSS),
        h('div', { className: 'asg-card' },
          h('div', { className: 'asg-strip' }, copy.waiting),
          h('div', { className: 'asg-body' },
            h('div', { className: 'asg-headline' }, title),
            settings.hint === 'inline' && h('p', { className: 'asg-description' }, copy.sessionNote),
            failure !== null && h('p', { className: 'asg-error' }, format(copy.failure, { message: failure })),
          ),
          h('div', { className: 'asg-actions' },
            h('button', {
              type: 'button', className: 'asg-btn asg-btn--reject', disabled: answered, onClick: reject,
            }, copy.reject),
            h('button', {
              type: 'button', className: 'asg-btn', disabled: answered, onClick: allowOnce,
            }, copy.allowOnce),
            showsSession && h('button', {
              type: 'button', className: 'asg-btn asg-btn--primary', disabled: answered, onClick: allowSession,
              ...(settings.hint === 'tooltip' ? { title: copy.sessionNote } : {}),
            }, copy.allowSession),
          ),
        ),
      );
    }

    /** Two-button card used when the setting sends failures here instead of the shipped panel. */
    function BuiltinFallbackCard(props) {
      const approval = props.matched;
      const { settings } = useSettings(props.form);
      const { copy } = useCopy(props.ctx, settings);
      const [answered, setAnswered] = React.useState(false);
      const answer = (outcome) => {
        if (!approval.answerable) return;
        setAnswered(true);
        approval.answer(outcome).catch(() => { setAnswered(false); });
      };
      return h('div', { className: 'asg-root' },
        h('style', null, CSS),
        h('div', { className: 'asg-card' },
          h('div', { className: 'asg-strip' }, copy.waiting),
          h('div', { className: 'asg-body' }, h('div', { className: 'asg-headline' }, copy.escalation.replace('{toolName}', String(approval.toolName)))),
          h('div', { className: 'asg-actions' },
            h('button', { type: 'button', className: 'asg-btn asg-btn--reject', disabled: answered, onClick: () => { answer('rejected'); } }, copy.reject),
            h('button', { type: 'button', className: 'asg-btn asg-btn--primary', disabled: answered, onClick: () => { answer('allowed-once'); } }, copy.allowOnce),
          ),
        ),
      );
    }

    /** Catch a rendering failure and hand the request somewhere it can still be answered. */
    class CardBoundary extends React.Component {
      constructor(props) {
        super(props);
        this.state = { failed: false };
      }

      static getDerivedStateFromError() {
        return { failed: true };
      }

      componentDidCatch() {
        if (this.props.settings.fallbackOnError) this.props.onShipToStandard();
      }

      render() {
        if (!this.state.failed) return this.props.children;
        if (this.props.settings.fallbackOnError) return null;
        return h(BuiltinFallbackCard, {
          matched: this.props.matched,
          ctx: this.props.ctx,
          form: this.props.form,
        });
      }
    }

    /** Composer takeover: renders the card inside the boundary. */
    function ApprovalPanel(props) {
      const { settings } = useSettings(props.form);
      return h(CardBoundary, {
        settings,
        matched: props.matched,
        ctx: props.ctx,
        form: props.form,
        onShipToStandard: props.onShipToStandard,
      }, h(ApprovalCard, props));
    }

    /** One labelled row of the settings card. */
    function Row(props) {
      return h('div', { className: 'asg-settings-row' },
        h('label', { className: 'asg-settings-label' }, props.label),
        props.control,
      );
    }

    /** Plugin configuration card inside Settings → General. */
    function SettingsCard(props) {
      const form = props.form;
      const { settings, snapshot } = useSettings(form);
      const { copy } = useCopy(props.ctx, settings);
      const [failure, setFailure] = React.useState(null);
      const ready = snapshot !== undefined && snapshot !== null && snapshot.status === 'ready' && snapshot.writable === true;

      const write = (field, value) => {
        setFailure(null);
        Promise.resolve(form.set(field, value)).then((accepted) => {
          if (accepted !== true) setFailure(copy.saveFailed);
        }).catch(() => { setFailure(copy.saveFailed); });
      };

      const select = (field, current, options) => h('select', {
        disabled: !ready,
        value: current,
        onChange: (event) => { write(field, event.target.value); },
      }, options.map(([value, label]) => h('option', { key: value, value }, label)));

      return h('div', { className: 'asg-settings' },
        h('style', null, CSS),
        h('div', { className: 'asg-settings-title' }, copy.settingsTitle),
        h('p', { className: 'asg-settings-note' }, copy.settingsNote),
        snapshot !== undefined && snapshot !== null && snapshot.status === 'unavailable'
          && h('p', { className: 'asg-settings-error' }, copy.unavailable),
        h(Row, {
          label: copy.language,
          control: select('language', settings.language, [
            ['auto', copy.languageAuto],
            ['ru', copy.languageRu],
            ['en', copy.languageEn],
          ]),
        }),
        h(Row, {
          label: copy.scope,
          control: select('sessionOptionScope', settings.sessionOptionScope, [
            ['file-tools', copy.scopeFileTools],
            ['all', copy.scopeAll],
          ]),
        }),
        h(Row, {
          label: copy.hintLabel,
          control: select('hint', settings.hint, [
            ['inline', copy.hintInline],
            ['tooltip', copy.hintTooltip],
            ['hidden', copy.hintHidden],
          ]),
        }),
        h('div', { className: 'asg-settings' },
          h('label', { className: 'asg-settings-label' },
            h('input', {
              type: 'checkbox',
              disabled: !ready,
              checked: settings.fallbackOnError === true,
              onChange: (event) => { write('fallbackOnError', event.target.checked); },
            }),
            ' ' + copy.fallback,
          ),
          h('div', { className: 'asg-settings-help' }, copy.fallbackNote),
        ),
        failure !== null && h('p', { className: 'asg-settings-error' }, failure),
      );
    }

    return {
      inject: ['sessions', 'slots', 'locale', 'configForms'],
      apply(ctx) {
        const form = ctx.configForms.get(ENTRY);
        ctx.effect(() => ctx.locale.register(NS, 'ru', DICT.ru), 'asg: ru dictionary');
        ctx.effect(() => ctx.locale.register(NS, 'en', DICT.en), 'asg: en dictionary');

        let disposePanel = null;
        const shipToStandard = () => {
          if (disposePanel !== null) disposePanel();
        };

        ctx.slots.inject('conversation.composer', () => {
          disposePanel = ctx.slots.register({
            name: 'conversation.composer',
            priority: 0,
            select: (owner) => {
              const pending = owner.pendingInteraction;
              if (pending === undefined || pending === null) return null;
              if (pending.kind !== 'approval') return null;
              if (typeof pending.answer !== 'function') return null;
              return pending;
            },
            inject: () => ({ ctx, form, onShipToStandard: shipToStandard }),
          }, ApprovalPanel);
          return disposePanel;
        });

        ctx.slots.inject('settings.general.item', () => ctx.slots.register({
          name: 'settings.general.item',
          id: ENTRY,
          order: -10,
          locale: NS,
          inject: () => ({ ctx, form }),
        }, SettingsCard));
      },
    };
  },
});
