export const TYPES = {
    // Helpers
    PasswordHelper: Symbol("PasswordHelper"),
    JwtHelper: Symbol("JwtHelper"),

    // User
    UserRepository: Symbol("UserRepository"),
    UserValidator:  Symbol("UserValidator"),
    UserService:    Symbol("UserService"),
    UserController: Symbol("UserController"),

    // Match
    MatchRepository: Symbol("MatchRepository"),
    MatchValidator:  Symbol("MatchValidator"),
    MatchService:    Symbol("MatchService"),
    MatchController: Symbol("MatchController"),

    // Pitch
    PitchRepository: Symbol("PitchRepository"),
    PitchValidator:  Symbol("PitchValidator"),
    PitchService:    Symbol("PitchService"),
    PitchController: Symbol("PitchController"),

    // MatchPlayer
    MatchPlayerRepository: Symbol("MatchPlayerRepository"),
    MatchPlayerValidator:  Symbol("MatchPlayerValidator"),
    MatchPlayerService:    Symbol("MatchPlayerService"),
    MatchPlayerController: Symbol("MatchPlayerController"),

    // Review
    ReviewRepository: Symbol("ReviewRepository"),
    ReviewValidator: Symbol("ReviewValidator"),
    ReviewService: Symbol("ReviewService"),
    ReviewController: Symbol("ReviewController"),
    
    // Payment
    PaymentRepository: Symbol("PaymentRepository"),
    PaymentValidator: Symbol("PaymentValidator"),
    PaymentService: Symbol("PaymentService"),
    PaymentController: Symbol("PaymentController"),
    
    // Quest
    QuestRepository: Symbol("QuestRepository"),
    QuestValidator: Symbol("QuestValidator"),
    QuestService: Symbol("QuestService"),
    QuestController: Symbol("QuestController"),
    
    // QuestSubmission
    QuestSubmissionRepository: Symbol("QuestSubmissionRepository"),
    QuestSubmissionValidator: Symbol("QuestSubmissionValidator"),
    QuestSubmissionService: Symbol("QuestSubmissionService"),
    QuestSubmissionController: Symbol("QuestSubmissionController"),

    // Notification
    NotificationRepository: Symbol("NotificationRepository"),
    NotificationValidator: Symbol("NotificationValidator"),
    NotificationService: Symbol("NotificationService"),
    NotificationController: Symbol("NotificationController"),

    //RefreshToken
    RefreshTokenRepository: Symbol("RefreshTokenRepository"),

    StoreRepository: Symbol.for("StoreRepository"),
    StoreService: Symbol.for("StoreService"),
    StoreController: Symbol.for("StoreController"),
};