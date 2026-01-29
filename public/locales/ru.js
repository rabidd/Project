// Russian localization with custom fields
const ru = {
    code: 'ru',
    name: 'Русский',
    
    // Navigation
    nav: {
        backToList: '← Назад к списку',
        version: 'Версия',
        calculations: 'Расчет зарплат',
        home: 'Калькулятор распределения бюджета'
    },
    
    // Кнопки
    buttons: {
        addItem: '👤 Новый сотрудник',
        addAttribute: '+ Добавить достижение',
        removeItem: '🔥 Уволить сотрудника',
        autobalance: '⚖️ Автобаланс',
        createIteration: '🔄 Создать новую итерацию',
        createNew: 'Создать новый расчет',
        deleteCalculation: 'Удалить расчет',
        saveCalculation: 'Сохранить расчет',
        cancel: 'Отмена',
        confirm: 'Подтвердить',
        close: 'Закрыть',
        uploadAvatar: 'Загрузить фото',
        removeAvatar: 'Удалить'
    },
    
    // List page
    list: {
        title: 'Существующие расчеты',
        noCalculations: 'Нет расчетов. Создайте новый, чтобы начать!',
        versions: 'Версии',
        current: 'Текущая',
        totalBudget: 'Общий бюджет',
        distributed: 'Распределено',
        items: 'Сотрудников',
        lastUpdated: 'Последнее обновление'
    },
    
    // Fields
    fields: {
        calculationName: 'Название расчета',
        totalBudget: 'Общий бюджет',
        totalBudgetDistributed: 'Распределено бюджета',
        availableBandwidth: 'Доступный бюджет для повышения (%)',
        billableGoal: 'Цель по биллингу',
        budgetDistribution: 'Распределение бюджета',
        name: 'Имя',
        title: 'Должность',
        expectations: 'Ожидания',
        amount: 'Сумма',
        currentAmount: 'Текущая зарплата',
        newAmount: 'Новая зарплата',
        performance: 'Производительность',
        personalUtilization: 'Личная загрузка',
        extramile: 'Экстра достижения и провалы',
        excludeFromCalculations: 'Исключить из расчетов текущей итерации',
        exclusionJustification: 'Обоснование исключения',
        fired: 'Уволен',
        rehired: 'Возвращен'
    },
    
    // Placeholders
    placeholders: {
        attributeName: 'Опишите успех или провал...',
        attributeValue: 'Влияние (-5 до +5)'
    },
    
    // Messages
    messages: {
        noItems: 'Нет сотрудников. Нажмите "Добавить сотрудника", чтобы начать распределение бюджета.',
        noAttributes: 'Нет достижений',
        newInIteration: 'Новый в этой итерации',
        newItemNote: 'Этот сотрудник будет включен в расчеты бюджета начиная со следующей итерации.'
    },
    
    // Performance levels
    performance: {
        label: 'ПРОИЗВОДИТЕЛЬНОСТЬ:',
        levels: {
            belowExpectations: 'Ниже ожиданий',
            partiallyMeets: 'Частично соответствует',
            meets: 'Соответствует ожиданиям',
            exceeds: 'Превосходит',
            significantlyExceeds: 'Значительно превосходит'
        }
    },
    
    // Utilization levels
    utilization: {
        meets: 'Соответствует',
        partiallyMeets: 'Частично соответствует',
        notMeets: 'Не соответствует'
    },
    
    // Expectations levels
    expectations: {
        levels: {
            notMeet: 'Не соответствует',
            partiallyMeet: 'Частично соответствует',
            meet: 'Соответствует'
        }
    },
    
    // Percentile
    percentile: {
        currentTitle: 'Текущий перцентиль зарплаты',
        newTitle: 'Новый перцентиль зарплаты',
        fromPrevious: '% от предыдущей',
        ofRaisesBudget: '% от бюджета повышений',
        onlyOne: 'Единственный',
        noData: 'Нет данных',
        noTitle: 'Должность не выбрана'
    },
    
    // Indicators
    indicators: {
        salaryReduction: '⚠️ Обнаружено снижение зарплаты',
        raiseTooHigh: '⚠️ Повышение слишком большое (>{{percent}}% от бюджета)',
        raiseAboveTarget: '⚠️ Повышение превышает целевой показатель ({{min}}%-{{max}}%)',
        raiseWithinTarget: '✓ Повышение в пределах целевого показателя',
        noChange: '✓ Нет изменений по сравнению с предыдущей суммой',
        salaryReductionBudget: '⚠️ Снижение зарплаты - негативное влияние на бюджет',
        raiseTooMuchBudget: '⚠️ Повышение использует слишком много доступного бюджета (>50%)',
        raiseSignificantBudget: '⚠️ Повышение использует значительную часть бюджета (25-50%)',
        budgetLooksGood: '✓ Распределение бюджета выглядит хорошо',
        noBudgetImpact: '✓ Нет влияния на бюджет',
        fromPrevious: '% от предыдущей:',
        ofRaisesBudget: '% от бюджета повышений:',
    },
    
    // Modals
    modals: {
        createIteration: {
            title: 'Создать новую итерацию',
            message: 'Это заморозит текущую версию и создаст новую итерацию. Вы всегда сможете просмотреть предыдущие версии. Продолжить?',
            confirm: 'Создать итерацию'
        },
        autobalance: {
            availableAfterIteration: 'Автобалансировка доступна только после первой итерации.',
            setBandwidth: 'Пожалуйста, сначала установите "Доступный бюджет для повышения (%)".',
            noItems: 'Нет элементов для балансировки.',
            success: 'Автобалансировка завершена! Распределено ${{amount}} на основе производительности (среднее повышение {{percent}}%)'
        },
        success: 'Успешно',
        error: 'Ошибка',
        warning: 'Предупреждение',
        info: 'Уведомление'
    },
    
    // Titles options - RUSSIAN SPECIFIC
    titleOptions: {
        selectTitle: 'Выберите должность',
        titles: ['Junior Developer', 'Middle Developer', 'Senior Developer', 'Team Lead', 'Architect', 'Manager', 'Senior Manager', 'Director']
    },
    
    // Version badge
    versionBadge: {
        current: 'Текущая версия',
        historical: 'Историческая версия (только чтение)'
    },
    
    // Summary
    summary: {
        currentBudget: 'Текущий бюджет',
        availableForRaises: 'Доступно для повышения',
        totalBudget: 'Общий бюджет',
        distributed: 'Распределено',
        remaining: 'Остаток',
        previousVersionTotal: 'Итого предыдущей версии',
        change: 'Изменение',
        raisesBudgetAvailable: 'Доступно бюджета на повышения',
        raisesBudgetOverspent: 'Превышение бюджета на повышения',
        overBudget: 'превышение бюджета',
        overspent: 'превышение',
        budgetOverspent: 'Превышение бюджета',
        available: 'доступно'
    },
    
    // Charts
    charts: {
        performance: 'ПРОИЗВОДИТЕЛЬНОСТЬ:',
        salary: 'ЗАРПЛАТА:',
        billableGoalHistory: 'История целей по биллингу'
    },
    
    // New Hire Modal
    newHire: {
        title: 'Добавить нового сотрудника',
        nameLabel: 'Имя сотрудника',
        namePlaceholder: 'Введите полное имя',
        titleLabel: 'Должность',
        titlePlaceholder: 'Выберите должность',
        amountLabel: 'Текущая сумма',
        amountPlaceholder: '0.00',
        submitButton: '✓ Добавить сотрудника',
        cancelButton: 'Отмена',
        validationName: 'Пожалуйста, введите имя сотрудника',
        validationTitle: 'Пожалуйста, выберите должность',
        validationAmount: 'Пожалуйста, введите корректную сумму',
        hireType: 'Тип найма',
        newHire: 'Новый сотрудник',
        rehire: 'Вернуть уволенного',
        selectExEmployee: 'Выберите уволенного сотрудника',
        selectExEmployeePlaceholder: 'Выберите бывшего сотрудника...',
        validationExEmployee: 'Пожалуйста, выберите сотрудника для возврата'
    },
    
    // RUSSIAN SPECIFIC FIELDS
    customFields: {
        department: 'Отдел',
        hireDate: 'Дата найма',
        lastReview: 'Последний пересмотр',
        location: 'Локация'
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = ru;
}
