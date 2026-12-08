import type { RoadmapTrack } from '../../types/roadmap';

export const AI_ML_TRACK: RoadmapTrack = {
  id: 'ai-ml',
  name: 'AI & Machine Learning',
  shortName: 'AI & ML',
  tagline: 'Math intuition, NumPy/Pandas pipelines, Classical ML, Neural Nets, Transformers, Vector DBs & Agents.',
  accentColor: '#A78BFA',
  nodes: [
    {
      id: 'aiml-math-intuition',
      trackId: 'ai-ml',
      tier: 'foundations',
      order: 1,
      title: 'Linear Algebra & Calculus Intuition',
      subtitle: 'Dot products, cosine similarity, matrix projections, and gradient descent',
      required: true,
      estimatedMinutes: 30,
      prerequisites: [],
      summary:
        'Machine learning models represent data as vectors and transformations as matrix multiplications. Dot products and cosine similarity measure semantic alignment between embeddings, while partial derivatives (gradients) point in the steepest ascent of loss—telling gradient descent which direction to nudge weights.',
      keyPoints: [
        'Dot product `a · b` equals `||a|| ||b|| cos(θ)`: normalized vectors turn dot products into fast cosine similarity.',
        'Matrix multiplication `X @ W` projects a batch of feature vectors simultaneously into a new representation space.',
        'The Chain Rule allows loss gradients at the output to propagate backward layer-by-layer through arbitrarily deep models.'
      ],
      codeExample: {
        language: 'python',
        filename: 'similarity_grad.py',
        code: `import numpy as np

def cosine_similarity(a: np.ndarray, b: np.ndarray) -> float:
    denom = np.linalg.norm(a) * np.linalg.norm(b)
    if denom == 0.0:
        return 0.0
    return float(np.dot(a, b) / denom)

# Single-step gradient descent on MSE: L = mean((w * x - y)^2)
x = np.array([1.0, 2.0, 3.0])
y = np.array([2.0, 4.0, 6.0])
w, lr = 0.5, 0.05

for _ in range(50):
    pred = w * x
    grad_w = float(np.mean(2.0 * (pred - y) * x))
    w -= lr * grad_w`
      },
      proTip: {
        title: 'L2-Normalize Embeddings Once at Index Time',
        body: 'If you L2-normalize every embedding vector (`v / norm(v)`) before storing it, cosine similarity reduces to a pure dot product—cutting vector search compute and avoiding repeated division.'
      },
      skillsChecklist: [
        { id: 'aiml-math-1', label: 'Compute dot products and cosine similarity geometrically and in NumPy' },
        { id: 'aiml-math-2', label: 'Verify matrix multiplication shapes `(batch, d_in) @ (d_in, d_out)`' },
        { id: 'aiml-math-3', label: 'Explain why gradient descent updates weights opposite the gradient (`w -= lr * grad`)' },
        { id: 'aiml-math-4', label: 'Trace the multivariable Chain Rule through composite neural layers' }
      ],
      definitions: [
        { term: 'Dot Product', definition: 'Sum of element-wise products `sum(a_i * b_i)` measuring alignment and magnitude projection between two vectors.' },
        { term: 'Cosine Similarity', definition: 'Angle-only similarity metric `dot(a, b) / (||a|| ||b||)` ranging from -1 (opposite) to +1 (identical direction).' },
        { term: 'Gradient', definition: 'Vector of partial derivatives pointing in the direction of steepest increase of a loss function.' },
        { term: 'Learning Rate', definition: 'Hyperparameter scaling the step size taken opposite the gradient during optimization.' }
      ],
      quiz: [
        {
          question: 'If two unit-length embedding vectors have a dot product of `1.0`, what does that mean geometrically?',
          options: [
            'They are orthogonal (90 degrees apart)',
            'They point in the exact same direction (0 degrees apart)',
            'They point in opposite directions (180 degrees apart)',
            'One of the vectors is all zeros'
          ],
          correctIndex: 1,
          explanation: 'For unit vectors, `dot(a, b) = cos(θ)`. `cos(0°) = 1.0` means identical direction.'
        },
        {
          question: 'What is the output shape when multiplying batch `X` of shape `(32, 128)` by weight matrix `W` of shape `(128, 64)`?',
          options: ['(128, 128)', '(32, 64)', '(64, 32)', 'Shape mismatch error'],
          correctIndex: 1,
          explanation: 'Inner dimensions `(128)` match and contract, yielding `(32, 64)`.'
        },
        {
          question: 'Why does gradient descent subtract `lr * grad` (`w -= lr * grad`) rather than adding it?',
          options: [
            'Because gradients point toward steepest ASCENT of loss, and we want to minimize loss',
            'Because Python floats overflow when added',
            'Because weights must always stay negative',
            'Because learning rate is negative'
          ],
          correctIndex: 0,
          explanation: 'Stepping in the negative gradient direction moves downhill toward lower loss.'
        },
        {
          question: 'What happens if you set the learning rate `lr` orders of magnitude too large?',
          options: [
            'Model converges instantaneously',
            'Steps overshoot the valley minimum, causing loss to oscillate wildly or diverge to NaN',
            'Gradients become exactly zero',
            'Cosine similarity turns negative'
          ],
          correctIndex: 1,
          explanation: 'Oversized steps bounce across loss walls and amplify parameter magnitudes until numerical overflow.'
        }
      ],
      exercise: {
        title: 'Batch Cosine Similarity Matrix in NumPy',
        prompt: 'Write `pairwise_cosine(A, B)` for matrices `A (m, d)` and `B (n, d)` returning an `(m, n)` similarity matrix using vectorized L2 normalization and `@`.',
        language: 'python',
        starterCode: `import numpy as np

def pairwise_cosine(a: np.ndarray, b: np.ndarray) -> np.ndarray:
    # Normalize rows and return (m, n) similarity matrix
    pass`,
        hint: 'Divide each row by `np.linalg.norm(x, axis=1, keepdims=True)` (clamped with `np.maximum(..., 1e-12)`), then return `a_norm @ b_norm.T`.',
        solutionCode: `import numpy as np

def pairwise_cosine(a: np.ndarray, b: np.ndarray) -> np.ndarray:
    a_norm = a / np.maximum(np.linalg.norm(a, axis=1, keepdims=True), 1e-12)
    b_norm = b / np.maximum(np.linalg.norm(b, axis=1, keepdims=True), 1e-12)
    return a_norm @ b_norm.T`
      },
      resources: [
        { title: 'Essence of Linear Algebra', creatorOrSource: '3Blue1Brown (YouTube)', url: 'https://www.youtube.com/results?search_query=3Blue1Brown+Essence+of+Linear+Algebra', kind: 'youtube' },
        { title: 'Gradient Descent & Calculus Intuition', creatorOrSource: '3Blue1Brown (YouTube)', url: 'https://www.youtube.com/results?search_query=3Blue1Brown+gradient+descent+neural+networks', kind: 'youtube' },
        { title: 'NumPy Quickstart — Official Docs', creatorOrSource: 'NumPy', url: 'https://numpy.org/doc/stable/user/quickstart.html', kind: 'docs' }
      ]
    },
    {
      id: 'aiml-numpy-pandas',
      trackId: 'ai-ml',
      tier: 'foundations',
      order: 2,
      title: 'NumPy & Pandas Data Pipelines',
      subtitle: 'Vectorization, broadcasting, zero-copy views, and leakage-free transforms',
      required: true,
      estimatedMinutes: 30,
      prerequisites: ['aiml-math-intuition'],
      summary:
        'Row-by-row Python loops (`df.iterrows()`) run orders of magnitude slower than vectorized C/SIMD NumPy operations. Broadcasting aligns arrays of compatible shapes automatically without copying memory, while strict train/test split discipline ensures feature scalers never leak test statistics.',
      keyPoints: [
        'Replace `.iterrows()` and `.apply(axis=1)` with vectorized NumPy masks, `np.where()`, or Polars/Pandas column arithmetic.',
        'Understand NumPy views vs. copies: slicing returns a view sharing memory; boolean fancy indexing returns a copy.',
        'Always fit scalers, imputers, and encoders strictly on training data before transforming validation/test splits.'
      ],
      codeExample: {
        language: 'python',
        filename: 'vectorized_pipeline.py',
        code: `import numpy as np
import pandas as pd

df = pd.DataFrame({
    "latency_ms": [42, 185, 610, 95, 1200],
    "status": [200, 200, 503, 200, 500],
})

# Vectorized feature engineering (no Python row loops)
df["is_error"] = (df["status"] >= 500).astype(np.int8)
df["log_latency"] = np.log1p(df["latency_ms"])

# Z-score normalization using training-set mean & std
mean = df["log_latency"].mean()
std = df["log_latency"].std(ddof=0)
df["z_latency"] = (df["log_latency"] - mean) / std`
      },
      proTip: {
        title: 'Computing Mean/Std Before Splitting Leaks Future Data',
        body: 'Normalizing an entire DataFrame before calling `train_test_split` leaks test-set distribution into your training features and inflates offline validation scores. Always fit `StandardScaler` inside a scikit-learn `Pipeline`.'
      },
      skillsChecklist: [
        { id: 'aiml-np-1', label: 'Vectorize conditional column transforms using `np.where` and boolean masks' },
        { id: 'aiml-np-2', label: 'Predict NumPy broadcasting output shapes without extra memory copies' },
        { id: 'aiml-np-3', label: 'Distinguish basic slice views from fancy-indexing copies to avoid `SettingWithCopy` bugs' },
        { id: 'aiml-np-4', label: 'Prevent train/test data leakage by fitting preprocessing strictly on train splits' }
      ],
      definitions: [
        { term: 'Vectorization', definition: 'Executing array operations over contiguous memory buffers in compiled C/SIMD loops instead of Python `for` loops.' },
        { term: 'Broadcasting', definition: 'NumPy rule stretching dimensions of size `1` (or missing leading dims) virtually to match another array’s shape.' },
        { term: 'Data Leakage', definition: 'Information from validation/test splits (such as global mean, target encoding, or future rows) contaminating training features.' },
        { term: 'Memory View', definition: 'A lightweight NumPy slice sharing the underlying data buffer with its parent array rather than allocating a copy.' }
      ],
      quiz: [
        {
          question: 'Why should you avoid `df.iterrows()` on a 1-million-row Pandas DataFrame?',
          options: [
            'iterrows() mutates the DataFrame index permanently',
            'iterrows() boxes every row into a new Pandas Series in pure Python, losing C-level vectorization',
            'iterrows() cannot read floating-point columns',
            'iterrows() sorts rows randomly'
          ],
          correctIndex: 1,
          explanation: 'Constructing a Series per row in Python drops C vectorization and runs 100x–1000x slower.'
        },
        {
          question: 'Given `A` of shape `(4, 3)` and `b` of shape `(3,)`, what is the shape of `A + b` via NumPy broadcasting?',
          options: ['Raises ValueError', '(4, 3)', '(3, 4)', '(4, 1)'],
          correctIndex: 1,
          explanation: 'NumPy right-aligns shapes (`(4, 3)` and `(1, 3)`) and broadcasts `b` across all 4 rows to `(4, 3)`.'
        },
        {
          question: 'You call `scaler.fit_transform(X)` on the full dataset BEFORE `train_test_split(X, y)`. What went wrong?',
          options: [
            'StandardScaler only accepts integers',
            'Test-set mean and variance leaked into training features, producing overly optimistic validation scores',
            'train_test_split reverses the scaling',
            'Nothing; fitting globally is best practice'
          ],
          correctIndex: 1,
          explanation: 'Always split first and call `fit_transform` only on `X_train`, then `.transform(X_test)`.'
        },
        {
          question: 'What does `sub = arr[1:3]; sub[0] = 99` do to the original 1D NumPy array `arr = np.array([10, 20, 30, 40])`?',
          options: [
            'Leaves `arr` unchanged',
            'Modifies `arr[1]` to `99` because basic slicing creates a shared-memory view',
            'Raises ValueError',
            'Modifies `arr[0]` to `99`'
          ],
          correctIndex: 1,
          explanation: 'Basic slicing in NumPy returns a view referencing the original buffer; call `.copy()` when an isolated copy is needed.'
        }
      ],
      exercise: {
        title: 'Vectorized Z-Score & Safe Outlier Clipping',
        prompt: 'Write `clip_and_normalize(train_col, test_col)` that computes the 99th percentile cap and mean/std strictly from `train_col` and transforms both arrays without Python loops.',
        language: 'python',
        starterCode: `import numpy as np

def clip_and_normalize(train_col: np.ndarray, test_col: np.ndarray):
    # Compute cap, mean, std on train_col only, then clip and standardize both
    pass`,
        hint: 'Use `cap = np.quantile(train_col, 0.99)`, `tr_c = np.clip(train_col, None, cap)`, compute `mu, sigma` on `tr_c`, and apply to both.',
        solutionCode: `import numpy as np

def clip_and_normalize(train_col: np.ndarray, test_col: np.ndarray):
    cap = float(np.quantile(train_col, 0.99))
    tr_clipped = np.clip(train_col, None, cap)
    te_clipped = np.clip(test_col, None, cap)

    mean = float(np.mean(tr_clipped))
    std = float(np.std(tr_clipped)) or 1.0
    return (tr_clipped - mean) / std, (te_clipped - mean) / std`
      },
      resources: [
        { title: 'NumPy Broadcasting & Vectorization', creatorOrSource: 'Keith Galli / freeCodeCamp (YouTube)', url: 'https://www.youtube.com/results?search_query=NumPy+broadcasting+vectorization+tutorial', kind: 'youtube' },
        { title: 'Pandas Performance & Avoiding Leakage', creatorOrSource: 'Rob Mulla / Kaggle (YouTube)', url: 'https://www.youtube.com/results?search_query=Rob+Mulla+Pandas+speed+vectorization', kind: 'youtube' },
        { title: 'Broadcasting — NumPy Docs', creatorOrSource: 'NumPy', url: 'https://numpy.org/doc/stable/user/basics.broadcasting.html', kind: 'docs' }
      ]
    },
    {
      id: 'aiml-classical-ml',
      trackId: 'ai-ml',
      tier: 'intermediate',
      order: 3,
      title: 'Classical ML & Evaluation Metrics',
      subtitle: 'Regression, Trees, XGBoost, PR-AUC vs. ROC-AUC, and bias-variance',
      required: true,
      estimatedMinutes: 35,
      prerequisites: ['aiml-numpy-pandas'],
      summary:
        'For tabular datasets, gradient-boosted decision trees (XGBoost, LightGBM, CatBoost) routinely outperform deep neural networks with far less tuning and compute. Choosing the right evaluation metric matters more than model architecture—accuracy is actively misleading on imbalanced classes like fraud or anomaly detection.',
      keyPoints: [
        'Use Stratified K-Fold cross-validation for imbalanced classification and Group/Time splits for temporal or user-grouped data.',
        'Prefer Precision-Recall AUC (PR-AUC) or F1 over accuracy/ROC-AUC when positive classes are rare (<5%).',
        'Regularize trees via `max_depth`, `min_child_weight`, `subsample`, and early stopping on a validation fold.'
      ],
      codeExample: {
        language: 'python',
        filename: 'tabular_pipeline.py',
        code: `from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.metrics import average_precision_score
from sklearn.model_selection import StratifiedKFold, cross_val_predict
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.ensemble import HistGradientBoostingClassifier

def evaluate_tabular(X, y, num_cols: list[str], cat_cols: list[str]) -> float:
    prep = ColumnTransformer([
        ("num", Pipeline([("imp", SimpleImputer(strategy="median")), ("sc", StandardScaler())]), num_cols),
        ("cat", OneHotEncoder(handle_unknown="ignore", sparse_output=False), cat_cols),
    ])
    clf = Pipeline([("prep", prep), ("model", HistGradientBoostingClassifier(max_depth=6))])
    cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    probs = cross_val_predict(clf, X, y, cv=cv, method="predict_proba")[:, 1]
    return float(average_precision_score(y, probs))`
      },
      proTip: {
        title: 'Always Check Temporal Leakage on User/Time Data',
        body: 'Randomly shuffling time-series transactions into train/test folds lets the model peek at tomorrow’s behavior to predict today. Use `TimeSeriesSplit` or strict chronological cutoffs.'
      },
      skillsChecklist: [
        { id: 'aiml-cl-1', label: 'Diagnose underfitting (high bias) vs. overfitting (high variance) from train/val loss gaps' },
        { id: 'aiml-cl-2', label: 'Select Precision, Recall, F1, PR-AUC, or ROC-AUC appropriately for class imbalance' },
        { id: 'aiml-cl-3', label: 'Build leakage-free preprocessing + estimator pipelines with `ColumnTransformer`' },
        { id: 'aiml-cl-4', label: 'Tune gradient boosted tree regularization (`max_depth`, `learning_rate`, early stopping)' }
      ],
      definitions: [
        { term: 'Bias-Variance Trade-off', definition: 'Balance between underfitting errors from overly simple models (bias) and sensitivity to training noise (variance).' },
        { term: 'PR-AUC', definition: 'Area under the Precision-Recall curve; superior to ROC-AUC when positive labels are very rare (<5%).' },
        { term: 'Gradient Boosting (XGBoost)', definition: 'Ensemble training shallow decision trees sequentially, where each new tree fits the residual errors of prior trees.' },
        { term: 'Stratified K-Fold', definition: 'Cross-validation split preserving the exact class ratio across every fold.' }
      ],
      quiz: [
        {
          question: 'On a fraud dataset where only 0.2% of transactions are fraudulent, why is a 99.8% accuracy score useless?',
          options: [
            'Accuracy only works for regression models',
            'A trivial classifier predicting "not fraud" for every row achieves 99.8% accuracy while catching zero fraud',
            'Gradient boosting cannot optimize accuracy',
            '0.2% datasets always overfit linear models'
          ],
          correctIndex: 1,
          explanation: 'Under severe imbalance, accuracy masks 0% recall on the minority class; evaluate PR-AUC or recall at fixed precision.'
        },
        {
          question: 'Your XGBoost model achieves 99.5% PR-AUC on training folds and 68% PR-AUC on validation. Which change reduces this overfitting?',
          options: [
            'Increase `max_depth` from 5 to 15',
            'Decrease `max_depth`, raise `min_child_weight` / L2 reg, and enable `subsample < 1.0` with early stopping',
            'Remove validation fold',
            'Train for 10x more trees without early stopping'
          ],
          correctIndex: 1,
          explanation: 'High train / low validation indicates high variance (overfitting); shallower trees, subsampling, and early stopping regularize effectively.'
        },
        {
          question: 'Why must customer churn prediction models be evaluated using chronological time splits rather than random K-Fold?',
          options: [
            'Random K-Fold runs slower',
            'Random shuffling leaks future user behavior patterns into past training rows',
            'Time splits double dataset size',
            'Logistic regression forbids random shuffling'
          ],
          correctIndex: 1,
          explanation: 'In temporal problems, random splitting leaks future target regimes and macro shifts into training.'
        },
        {
          question: 'What does `OneHotEncoder(handle_unknown="ignore")` prevent in production?',
          options: [
            'Missing numeric values',
            'Crashing with ValueError when inference sees a brand-new category never present in training',
            'Tree overfitting',
            'Class imbalance'
          ],
          correctIndex: 1,
          explanation: '`handle_unknown="ignore"` encodes unseen categories as all-zero indicator vectors instead of raising an exception.'
        }
      ],
      exercise: {
        title: 'Build a Leakage-Free Stratified Evaluation Helper',
        prompt: 'Write `train_and_score_pr_auc(X, y)` using `StratifiedKFold(n_splits=5)` and a `Pipeline` with `StandardScaler` + `LogisticRegression(class_weight="balanced")` returning PR-AUC.',
        language: 'python',
        starterCode: `from sklearn.linear_model import LogisticRegression
from sklearn.metrics import average_precision_score
from sklearn.model_selection import StratifiedKFold, cross_val_predict
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

def train_and_score_pr_auc(X, y) -> float:
    pass`,
        hint: 'Build `Pipeline([("scaler", StandardScaler()), ("clf", LogisticRegression(class_weight="balanced"))])` and pass to `cross_val_predict(..., method="predict_proba")[:, 1]`.',
        solutionCode: `from sklearn.linear_model import LogisticRegression
from sklearn.metrics import average_precision_score
from sklearn.model_selection import StratifiedKFold, cross_val_predict
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

def train_and_score_pr_auc(X, y) -> float:
    pipe = Pipeline([
        ("scaler", StandardScaler()),
        ("clf", LogisticRegression(class_weight="balanced", max_iter=500)),
    ])
    cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    probs = cross_val_predict(pipe, X, y, cv=cv, method="predict_proba")[:, 1]
    return float(average_precision_score(y, probs))`
      },
      resources: [
        { title: 'XGBoost & Gradient Boosting Clearly Explained', creatorOrSource: 'StatQuest (YouTube)', url: 'https://www.youtube.com/results?search_query=StatQuest+XGBoost+gradient+boost', kind: 'youtube' },
        { title: 'ROC-AUC vs Precision-Recall Curves', creatorOrSource: 'StatQuest (YouTube)', url: 'https://www.youtube.com/results?search_query=StatQuest+ROC+AUC+precision+recall', kind: 'youtube' },
        { title: 'scikit-learn Pipelines & Composite Estimators', creatorOrSource: 'scikit-learn Docs', url: 'https://scikit-learn.org/stable/modules/compose.html', kind: 'docs' }
      ]
    },
    {
      id: 'aiml-neural-nets',
      trackId: 'ai-ml',
      tier: 'intermediate',
      order: 4,
      title: 'Neural Networks & Backpropagation',
      subtitle: 'Autograd, activations (GELU/ReLU), AdamW, LayerNorm, and residuals',
      required: true,
      estimatedMinutes: 35,
      prerequisites: ['aiml-math-intuition', 'aiml-classical-ml'],
      summary:
        'Deep neural networks stack linear projections (`Wx + b`) with non-linear activations (`ReLU`, `GELU`), normalization (`LayerNorm`), and residual skip connections (`x + F(x)`). Automatic differentiation builds a computation graph during the forward pass and applies the chain rule in reverse during `.backward()` to update parameters via AdamW.',
      keyPoints: [
        'Non-linear activation functions are mandatory—stacking linear layers without activations collapses mathematically into a single matrix.',
        'Residual connections (`x + sublayer(x)`) create unimpeded gradient highways, enabling 100+ layer networks to train stably.',
        'Always call `optimizer.zero_grad()` before `loss.backward()` in PyTorch, otherwise gradients accumulate across batches.'
      ],
      codeExample: {
        language: 'python',
        filename: 'mlp_block.py',
        code: `import torch
import torch.nn as nn

class ResidualMLPBlock(nn.Module):
    def __init__(self, dim: int, hidden_mult: int = 4) -> None:
        super().__init__()
        self.norm = nn.LayerNorm(dim)
        self.net = nn.Sequential(
            nn.Linear(dim, dim * hidden_mult),
            nn.GELU(),
            nn.Linear(dim * hidden_mult, dim),
        )

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        # Pre-LayerNorm residual formulation used in modern Transformers
        return x + self.net(self.norm(x))`
      },
      proTip: {
        title: 'Forgetting `model.eval()` and `torch.no_grad()` During Inference',
        body: 'In PyTorch, running validation without `model.eval()` leaves Dropout randomly zeroing activations and BatchNorm updating running stats, while omitting `torch.no_grad()` wastes gigabytes of VRAM storing activation graphs.'
      },
      skillsChecklist: [
        { id: 'aiml-nn-1', label: 'Write a complete PyTorch training step (`zero_grad` -> forward -> `backward` -> `step`)' },
        { id: 'aiml-nn-2', label: 'Explain why non-linear activations (ReLU/GELU) and residual skip connections prevent collapse' },
        { id: 'aiml-nn-3', label: 'Contrast `LayerNorm` (per-token across features) vs. `BatchNorm` (across batch)' },
        { id: 'aiml-nn-4', label: 'Switch cleanly to `model.eval()` + `torch.inference_mode()` during evaluation' }
      ],
      definitions: [
        { term: 'Autograd', definition: 'Dynamic reverse-mode automatic differentiation engine recording operations to compute exact parameter gradients via `.backward()`.' },
        { term: 'Residual Connection', definition: 'Skip connection `y = x + F(x)` allowing gradients to flow directly across deep layers without vanishing.' },
        { term: 'LayerNorm', definition: 'Normalization layer computing mean and variance across the feature dimension independently for each example/token.' },
        { term: 'AdamW', definition: 'Adaptive moment optimizer that decouples weight decay regularization from gradient scaling.' }
      ],
      quiz: [
        {
          question: 'What happens in a PyTorch training loop if you forget to call `optimizer.zero_grad()` on each iteration?',
          options: [
            'Weights reset to zero after every step',
            'Gradients from previous batches accumulate onto `.grad` instead of being cleared',
            'Loss becomes NaN on the very first batch',
            'Autograd disables backpropagation'
          ],
          correctIndex: 1,
          explanation: 'PyTorch sums new gradients into `.grad` by default; forgetting `zero_grad()` corrupts normal single-batch steps.'
        },
        {
          question: 'If you build a 10-layer network using `nn.Linear` layers with NO activation functions between them, what function class can it represent?',
          options: [
            'Arbitrary non-linear curves',
            'Only a single linear transformation `W_eff * x + b_eff`, equivalent to 1 linear layer',
            'Only binary step functions',
            'Piecewise quadratic splines'
          ],
          correctIndex: 1,
          explanation: 'A product of linear matrices `W_10 ... W_1 x` collapses mathematically into a single linear matrix.'
        },
        {
          question: 'Why do modern LLMs use `LayerNorm` / `RMSNorm` instead of `BatchNorm`?',
          options: [
            'BatchNorm does not work on GPUs',
            'BatchNorm depends on batch statistics across samples, which breaks on variable sequence lengths and tiny inference batch sizes',
            'LayerNorm eliminates matrix multiplications',
            'BatchNorm cannot normalize floats'
          ],
          correctIndex: 1,
          explanation: 'LayerNorm normalizes independently per token across its embedding features, working identically at batch size 1 or 512.'
        },
        {
          question: 'Which two context/mode calls should always wrap PyTorch inference?',
          options: [
            '`model.train()` and `loss.backward()`',
            '`model.eval()` and `with torch.inference_mode():` (or `torch.no_grad()`)',
            '`optimizer.zero_grad()` and `model.eval()`',
            '`torch.enable_grad()`'
          ],
          correctIndex: 1,
          explanation: '`model.eval()` disables Dropout/training stats and `inference_mode()` skips storing activation graphs for backprop.'
        }
      ],
      exercise: {
        title: 'Write a Complete Single-Batch PyTorch Training & Eval Step',
        prompt: 'Complete `train_step(model, opt, loss_fn, x, y)` and `eval_loss(model, loss_fn, x, y)` safely.',
        language: 'python',
        starterCode: `import torch

def train_step(model, optimizer, loss_fn, x, y) -> float:
    # Set train mode, zero grads, forward, backward, step, return scalar loss
    pass

def eval_loss(model, loss_fn, x, y) -> float:
    # Set eval mode, disable autograd, compute scalar loss
    pass`,
        hint: 'Use `model.train()`, `optimizer.zero_grad()`, `loss.backward()`, `optimizer.step()` in `train_step`; `model.eval()` + `with torch.inference_mode():` in `eval_loss`.',
        solutionCode: `import torch

def train_step(model, optimizer, loss_fn, x, y) -> float:
    model.train()
    optimizer.zero_grad()
    loss = loss_fn(model(x), y)
    loss.backward()
    optimizer.step()
    return float(loss.item())

def eval_loss(model, loss_fn, x, y) -> float:
    model.eval()
    with torch.inference_mode():
        loss = loss_fn(model(x), y)
        return float(loss.item())`
      },
      resources: [
        { title: 'Building micrograd (Backprop from Scratch)', creatorOrSource: 'Andrej Karpathy (YouTube)', url: 'https://www.youtube.com/results?search_query=Andrej+Karpathy+micrograd+backpropagation', kind: 'youtube' },
        { title: 'Neural Networks & Backpropagation Series', creatorOrSource: '3Blue1Brown (YouTube)', url: 'https://www.youtube.com/results?search_query=3Blue1Brown+backpropagation', kind: 'youtube' },
        { title: 'Autograd Mechanics — PyTorch Docs', creatorOrSource: 'PyTorch', url: 'https://pytorch.org/docs/stable/notes/autograd.html', kind: 'docs' }
      ]
    },
    {
      id: 'aiml-transformers',
      trackId: 'ai-ml',
      tier: 'pro-mastery',
      order: 5,
      title: 'Transformers & Self-Attention',
      subtitle: 'Scaled dot-product Q/K/V, causal masking, RoPE, and KV caching',
      required: true,
      estimatedMinutes: 40,
      prerequisites: ['aiml-neural-nets'],
      summary:
        'Transformers replace sequential recurrence with parallelizable Multi-Head Self-Attention. Each token projects into Query (Q), Key (K), and Value (V) vectors; scaling `QK^T` by `1/sqrt(d_k)` prevents softmax saturation, and causal upper-triangular masking prevents decoder tokens from attending to future tokens during training.',
      keyPoints: [
        'Self-attention complexity is O(N^2) in sequence length N—motivation for FlashAttention (IO-aware tiling) and KV caching.',
        'Causal autoregressive generation caches previously computed K and V tensors per layer so each new token takes O(N) instead of O(N^2).',
        'Multi-head attention splits embedding dimension across heads so different heads specialize in syntax, coreference, or long-range context.'
      ],
      codeExample: {
        language: 'python',
        filename: 'self_attention.py',
        code: `import math
import torch
import torch.nn.functional as F

def causal_self_attention(q: torch.Tensor, k: torch.Tensor, v: torch.Tensor) -> torch.Tensor:
    # q, k, v shape: (batch, heads, seq_len, head_dim)
    d_k = q.size(-1)
    scores = (q @ k.transpose(-2, -1)) / math.sqrt(d_k)

    seq_len = q.size(-2)
    mask = torch.triu(torch.ones(seq_len, seq_len, device=q.device, dtype=torch.bool), diagonal=1)
    scores = scores.masked_fill(mask, float("-inf"))

    weights = F.softmax(scores, dim=-1)
    return weights @ v`
      },
      proTip: {
        title: 'Why Divide Attention Scores by `sqrt(d_k)`?',
        body: 'As head dimension `d_k` grows, the variance of dot products `q · k` scales linearly with `d_k`. Large pre-softmax logits push softmax into regions with near-zero gradients, stalling learning.'
      },
      skillsChecklist: [
        { id: 'aiml-tr-1', label: 'Compute Scaled Dot-Product Attention `softmax(QK^T / sqrt(d_k)) V` from scratch' },
        { id: 'aiml-tr-2', label: 'Explain why causal upper-triangular `-inf` masking prevents future token leakage' },
        { id: 'aiml-tr-3', label: 'Analyze O(N^2) attention compute/memory scaling and how FlashAttention tiles SRAM' },
        { id: 'aiml-tr-4', label: 'Explain KV Cache mechanics during autoregressive token decoding' }
      ],
      definitions: [
        { term: 'Query, Key, Value (Q, K, V)', definition: 'Learned linear projections per token: Queries ask what context is needed, Keys advertise what a token offers, Values hold the payload aggregated.' },
        { term: 'Causal Mask', definition: 'Upper-triangular `-inf` mask applied before softmax so token `t` attends only to positions `<= t`.' },
        { term: 'KV Cache', definition: 'Inference memory buffer storing past tokens’ Key and Value tensors so generating token `t+1` skips recomputing prefix keys/values.' },
        { term: 'RoPE (Rotary Position Embedding)', definition: 'Relative positional encoding rotating Q and K pairs in 2D subspaces so attention scores depend on token distance.' }
      ],
      quiz: [
        {
          question: 'What is the purpose of the KV Cache during autoregressive LLM token generation?',
          options: [
            'It compresses model weights to 4-bit integers',
            'It stores Key and Value tensors of prior tokens so decoding the next token avoids recomputing the entire prefix',
            'It caches user prompts in Redis across requests',
            'It replaces positional embeddings'
          ],
          correctIndex: 1,
          explanation: 'Prefix Keys and Values do not change as new tokens decode, so caching them cuts per-step work dramatically.'
        },
        {
          question: 'Why does `causal_self_attention` fill masked future positions with `float("-inf")` BEFORE `softmax` instead of `0.0` AFTER `softmax`?',
          options: [
            '0.0 raises NaN in PyTorch',
            '`exp(-inf) == 0`, keeping softmax row sums strictly equal to `1.0`; zeroing after softmax breaks probability normalization',
            '-inf runs faster on CPUs',
            '0.0 triggers autograd errors'
          ],
          correctIndex: 1,
          explanation: 'Setting logits to `-inf` prior to softmax guarantees zero attention weight on future tokens while preserving valid probability distributions.'
        },
        {
          question: 'What happens to standard self-attention memory if you double context length from 4K to 8K tokens during training?',
          options: [
            'Increases 2x',
            'Increases 4x (quadratic O(N^2) attention score matrix unless tiled via FlashAttention)',
            'Stays constant',
            'Increases log2(N)'
          ],
          correctIndex: 1,
          explanation: 'Materializing the `N x N` attention matrix scales quadratically with sequence length `N`.'
        },
        {
          question: 'Why divide `Q @ K^T` by `math.sqrt(d_k)`?',
          options: [
            'To keep dot-product variance ~1 so softmax does not saturate into tiny-gradient regions',
            'To make `Q` and `K` orthogonal',
            'To normalize `V` vectors',
            'To enforce integer outputs'
          ],
          correctIndex: 0,
          explanation: 'Dividing by `sqrt(d_k)` stabilizes pre-softmax logit variance regardless of head dimension.'
        }
      ],
      exercise: {
        title: 'Implement Scaled Dot-Product Attention With Padding Mask',
        prompt: 'Write `attention(q, k, v, pad_mask=None)` where `pad_mask` has shape `(batch, 1, 1, seq_len)` with `True` indicating padded positions to ignore.',
        language: 'python',
        starterCode: `import math
import torch
import torch.nn.functional as F

def attention(q: torch.Tensor, k: torch.Tensor, v: torch.Tensor, pad_mask=None):
    # Compute scaled dot-product attention with optional padding mask
    pass`,
        hint: 'Scale `(q @ k.transpose(-2, -1)) / math.sqrt(q.size(-1))`, apply `scores.masked_fill(pad_mask, float("-inf"))` if `pad_mask is not None`, then `F.softmax(scores, dim=-1) @ v`.',
        solutionCode: `import math
import torch
import torch.nn.functional as F

def attention(q: torch.Tensor, k: torch.Tensor, v: torch.Tensor, pad_mask=None):
    scores = (q @ k.transpose(-2, -1)) / math.sqrt(q.size(-1))
    if pad_mask is not None:
        scores = scores.masked_fill(pad_mask, float("-inf"))
    weights = F.softmax(scores, dim=-1)
    return weights @ v`
      },
      resources: [
        { title: 'Let’s build GPT: from scratch, in code', creatorOrSource: 'Andrej Karpathy (YouTube)', url: 'https://www.youtube.com/results?search_query=Andrej+Karpathy+build+GPT+from+scratch', kind: 'youtube' },
        { title: 'Attention in Transformers Visually Explained', creatorOrSource: '3Blue1Brown (YouTube)', url: 'https://www.youtube.com/results?search_query=3Blue1Brown+attention+in+transformers', kind: 'youtube' },
        { title: 'PyTorch scaled_dot_product_attention Docs', creatorOrSource: 'PyTorch', url: 'https://pytorch.org/docs/stable/generated/torch.nn.functional.scaled_dot_product_attention.html', kind: 'docs' }
      ]
    },
    {
      id: 'aiml-embeddings-vectordb',
      trackId: 'ai-ml',
      tier: 'pro-mastery',
      order: 6,
      title: 'Embeddings & Vector Databases',
      subtitle: 'Semantic chunking, HNSW approximate nearest neighbors, and hybrid search',
      required: true,
      estimatedMinutes: 30,
      prerequisites: ['aiml-math-intuition', 'aiml-transformers'],
      summary:
        'Embedding models map text, code, or images into dense vectors where geometric proximity reflects semantic meaning. At millions of documents, brute-force cosine scans become too slow—Vector Databases (pgvector, Qdrant, Pinecone) build HNSW graphs for sub-10ms Approximate Nearest Neighbor (ANN) retrieval, ideally paired with BM25 lexical search for exact identifiers.',
      keyPoints: [
        'Chunk documents by semantic structure (headings, functions, paragraphs) with ~10–15% overlap, not arbitrary mid-word slices.',
        'Combine dense vector search with sparse keyword search (BM25 / Reciprocal Rank Fusion) so exact error codes and SKU names still match.',
        'Filter metadata (tenant_id, permissions, date) via pre-filtering or indexed payloads rather than post-filtering top-k results.'
      ],
      codeExample: {
        language: 'python',
        filename: 'hybrid_rrf.py',
        code: `def reciprocal_rank_fusion(
    dense_ids: list[str],
    sparse_ids: list[str],
    k: int = 60,
) -> list[tuple[str, float]]:
    scores: dict[str, float] = {}
    for rank, doc_id in enumerate(dense_ids, start=1):
        scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)
    for rank, doc_id in enumerate(sparse_ids, start=1):
        scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)

    return sorted(scores.items(), key=lambda item: item[1], reverse=True)`
      },
      proTip: {
        title: 'Post-Filtering Top-K Retrieval Drops Recall',
        body: 'If you fetch top-10 nearest vectors globally and then filter `WHERE tenant_id = 42`, you might end up with 0 results if other tenants occupied the top 10. Always use filtered ANN indexes.'
      },
      skillsChecklist: [
        { id: 'aiml-vec-1', label: 'Design structure-aware document chunking with contextual headers and overlap' },
        { id: 'aiml-vec-2', label: 'Explain HNSW hierarchical graph traversal and recall-vs-latency trade-offs' },
        { id: 'aiml-vec-3', label: 'Fuse dense semantic hits with sparse BM25 hits via Reciprocal Rank Fusion (RRF)' },
        { id: 'aiml-vec-4', label: 'Avoid empty top-k recall traps caused by post-filtering multi-tenant queries' }
      ],
      definitions: [
        { term: 'HNSW', definition: 'Hierarchical Navigable Small World graph enabling sub-linear O(log N) Approximate Nearest Neighbor vector search.' },
        { term: 'BM25', definition: 'Classic sparse lexical ranking algorithm scoring exact keyword matches weighted by term frequency and inverse document frequency.' },
        { term: 'Reciprocal Rank Fusion (RRF)', definition: 'Rank-combining formula `sum(1 / (k + rank_i))` merging incompatible scores from dense and sparse retrievers cleanly.' },
        { term: 'Pre-Filtering vs. Post-Filtering', definition: 'Applying metadata/tenant filters during graph traversal rather than pruning a global top-k list afterward.' }
      ],
      quiz: [
        {
          question: 'Why combine dense embeddings with BM25 keyword search in production search?',
          options: [
            'BM25 reduces GPU memory usage of the embedding model',
            'Dense embeddings capture semantic paraphrases while BM25 catches exact part numbers, error codes, and proper nouns',
            'HNSW graphs cannot store cosine distances',
            'Hybrid search removes the need to chunk documents'
          ],
          correctIndex: 1,
          explanation: 'Hybrid search with RRF pairs semantic generalization with exact lexical precision.'
        },
        {
          question: 'Why can `WHERE tenant_id = 7` post-filtering after fetching global top-10 ANN vectors return 0 results even when tenant 7 has 500 matching docs?',
          options: [
            'SQL refuses to filter vectors',
            'Other tenants’ documents filled all 10 global slots before the tenant filter ran',
            'HNSW deletes filtered records',
            'Cosine similarity is incompatible with integers'
          ],
          correctIndex: 1,
          explanation: 'Post-filtering shrinks the candidate pool after retrieval; use filtered HNSW / pre-filtering.'
        },
        {
          question: 'Why does Reciprocal Rank Fusion (`1 / (60 + rank)`) avoid normalizing raw BM25 scores against cosine similarities?',
          options: [
            'It uses only ordinal rank positions rather than uncalibrated raw similarity scales',
            'BM25 always ranges between 0 and 1',
            'It drops low-scoring documents automatically',
            'It runs inside the embedding model'
          ],
          correctIndex: 0,
          explanation: 'BM25 (unbounded positive) and cosine ([-1, 1]) have incomparable scales; RRF merges ranks robustly.'
        },
        {
          question: 'What happens if you split Python source files into fixed 200-character chunks without respecting function boundaries?',
          options: [
            'Vector DB compresses them better',
            'Function signatures get separated from their bodies, degrading retrieval relevance and context clarity',
            'Embeddings become twice as fast',
            'HNSW index refuses to insert'
          ],
          correctIndex: 1,
          explanation: 'AST- or heading-aware chunking preserves logical units so retrieved snippets remain self-contained.'
        }
      ],
      exercise: {
        title: 'Overlap-Preserving Paragraph Chunker',
        prompt: 'Write `chunk_paragraphs(paragraphs, max_chars)` grouping adjacent paragraphs up to `max_chars` while repeating the last paragraph as overlap into the next chunk.',
        language: 'python',
        starterCode: `def chunk_paragraphs(paragraphs: list[str], max_chars: int = 400) -> list[str]:
    # Group paragraphs into chunks <= max_chars with 1-paragraph overlap where possible
    pass`,
        hint: 'Accumulate `current = []`; when adding `p` exceeds `max_chars` and `current` is non-empty, emit `"\\n\\n".join(current)` and seed the next chunk with `[current[-1]]` if `len(current[-1]) + len(p) <= max_chars`.',
        solutionCode: `def chunk_paragraphs(paragraphs: list[str], max_chars: int = 400) -> list[str]:
    chunks: list[str] = []
    current: list[str] = []
    curr_len = 0

    for p in paragraphs:
        sep = 2 if current else 0
        if current and curr_len + sep + len(p) > max_chars:
            chunks.append("\\n\\n".join(current))
            overlap = current[-1]
            current = [overlap] if len(overlap) + 2 + len(p) <= max_chars else []
            curr_len = len(current[0]) if current else 0
        current.append(p)
        curr_len += (2 if len(current) > 1 else 0) + len(p)

    if current:
        chunks.append("\\n\\n".join(current))
    return chunks`
      },
      resources: [
        { title: 'HNSW & Vector Databases Under the Hood', creatorOrSource: 'James Briggs / Pinecone (YouTube)', url: 'https://www.youtube.com/results?search_query=HNSW+vector+database+explained+hybrid+search', kind: 'youtube' },
        { title: 'Embeddings & Hybrid Search Best Practices', creatorOrSource: 'DeepLearningAI / Fireship (YouTube)', url: 'https://www.youtube.com/results?search_query=hybrid+search+BM25+vector+RRF', kind: 'youtube' },
        { title: 'pgvector Documentation', creatorOrSource: 'pgvector GitHub', url: 'https://github.com/pgvector/pgvector', kind: 'docs' }
      ]
    },
    {
      id: 'aiml-rag-agents',
      trackId: 'ai-ml',
      tier: 'pro-mastery',
      order: 7,
      title: 'RAG Pipelines & AI Agents',
      subtitle: 'Reranking, structured tool calling, bounded agent loops, and eval harnesses',
      required: true,
      estimatedMinutes: 35,
      prerequisites: ['aiml-embeddings-vectordb'],
      summary:
        'Retrieval-Augmented Generation (RAG) grounds LLM responses in live, verifiable private data by retrieving -> reranking -> synthesizing with inline citations. AI Agents extend this loop with structured JSON tool calls (function calling), explicit step budgets, human-in-the-loop approval for side effects, and automated golden-dataset evaluations.',
      keyPoints: [
        'Use a two-stage pipeline: fast bi-encoder ANN retrieval (top 50) followed by a high-precision cross-encoder reranker (top 5).',
        'Enforce JSON Schema / structured outputs on tool arguments and enforce max-step + timeout guards on agent loops.',
        'Measure RAG quality separately across Retrieval (Context Recall/Precision) and Generation (Faithfulness/Groundedness).'
      ],
      codeExample: {
        language: 'python',
        filename: 'bounded_agent.py',
        code: `from dataclasses import dataclass

@dataclass
class AgentResult:
    answer: str
    citations: list[str]
    steps_used: int

def run_grounded_rag(query: str, retriever, reranker, llm, max_steps: int = 3) -> AgentResult:
    candidates = retriever.search(query, top_k=30)
    top_chunks = reranker.rerank(query, candidates, top_n=5)

    context = "\\n\\n".join(
        f"[{c.doc_id}] {c.text}" for c in top_chunks
    )
    prompt = (
        "Answer strictly from the provided sources and cite [doc_id]. "
        "If insufficient, state what is missing.\\n\\n"
        f"Sources:\\n{context}\\n\\nQuestion: {query}"
    )
    answer = llm.generate(prompt)
    return AgentResult(answer=answer, citations=[c.doc_id for c in top_chunks], steps_used=1)`
      },
      proTip: {
        title: 'Never Ship Prompts Without an Offline Eval Set',
        body: 'Tweaking a system prompt by eyeballing 3 examples routinely causes silent regressions elsewhere. Build a 50–100 example golden dataset testing retrieval recall, citation grounding, and tool-call JSON validity on every change.'
      },
      skillsChecklist: [
        { id: 'aiml-rag-1', label: 'Build two-stage retrieval (bi-encoder ANN + cross-encoder reranker)' },
        { id: 'aiml-rag-2', label: 'Enforce structured JSON schemas and validation on LLM tool calls' },
        { id: 'aiml-rag-3', label: 'Guard agent loops with `max_steps`, token budgets, and confirmation gates for mutating tools' },
        { id: 'aiml-rag-4', label: 'Separate Retrieval Recall evaluation from Answer Faithfulness evaluation' }
      ],
      definitions: [
        { term: 'Cross-Encoder Reranker', definition: 'Model scoring `(query, candidate)` jointly via cross-attention to reorder top retrieval candidates with high accuracy.' },
        { term: 'Structured Outputs / Tool Calling', definition: 'Constraining an LLM to emit schema-validated JSON function arguments instead of free-form prose.' },
        { term: 'Groundedness / Faithfulness', definition: 'Evaluation metric verifying every factual claim in an answer is directly supported by retrieved context.' },
        { term: 'Agent Step Budget', definition: 'Hard upper cap on tool-execution iterations preventing infinite retry loops and runaway API spend.' }
      ],
      quiz: [
        {
          question: 'What is the advantage of adding a cross-encoder reranker after vector database retrieval?',
          options: [
            'It reduces vector storage size on disk by 10x',
            'It scores query and document together with full cross-attention, dramatically boosting top-5 precision',
            'It eliminates the need for an LLM at generation time',
            'It replaces the need for document chunking'
          ],
          correctIndex: 1,
          explanation: 'Bi-encoders encode query/doc separately; cross-encoders attend jointly over both for superior top-N ranking.'
        },
        {
          question: 'Your RAG chatbot answers a question wrongly even though the prompt asks it to be accurate. How do you pinpoint whether retrieval or generation failed?',
          options: [
            'Increase model temperature to 1.2',
            'Check whether the gold answer chunk appeared in top-k retrieved context (Retrieval Recall) before blaming LLM synthesis',
            'Switch from JSON to XML prompts',
            'Add more system prompt adjectives'
          ],
          correctIndex: 1,
          explanation: 'If retrieval never surfaced the relevant passage, prompt engineering the LLM cannot fix it—debug retrieval recall first.'
        },
        {
          question: 'Why require human-in-the-loop confirmation or strict allowlists before an agent calls `send_email` or `delete_record`?',
          options: [
            'JSON schemas cannot represent strings',
            'Prompt injection inside retrieved documents or hallucinated args can trigger irreversible side effects',
            'Tool calling is slower without confirmation',
            'LLMs cannot return JSON twice'
          ],
          correctIndex: 1,
          explanation: 'Untrusted retrieved text can contain indirect prompt injections; mutating tools need explicit authorization gates.'
        },
        {
          question: 'Why enforce `max_steps` in an autonomous tool-calling loop?',
          options: [
            'To bound latency, prevent infinite failing tool-retry loops, and cap token cost',
            'To disable parallel tool calls',
            'Because Python while loops stop after 5 iterations',
            'To improve cosine similarity'
          ],
          correctIndex: 0,
          explanation: 'Without a step/timeout budget, an agent stuck on a broken tool or ambiguous query loops until quota exhaustion.'
        }
      ],
      exercise: {
        title: 'Bounded Tool-Calling Agent Loop',
        prompt: 'Write `run_agent(prompt, call_llm, tools, max_steps=4)` that executes tool calls returned as `{"tool": name, "args": dict}` up to `max_steps` and raises `RuntimeError` if exceeded.',
        language: 'python',
        starterCode: `def run_agent(prompt: str, call_llm, tools: dict, max_steps: int = 4) -> str:
    # Loop up to max_steps; if call_llm returns {"final": text}, return text;
    # if {"tool": name, "args": args}, execute tools[name](**args) and append result
    pass`,
        hint: 'Maintain `messages = [prompt]`; iterate `for _ in range(max_steps):`, validate `name in tools`, and raise `RuntimeError("Step budget exceeded")` if loop ends.',
        solutionCode: `def run_agent(prompt: str, call_llm, tools: dict, max_steps: int = 4) -> str:
    history = [{"role": "user", "content": prompt}]
    for _ in range(max_steps):
        reply = call_llm(history)
        if "final" in reply:
            return reply["final"]
        tool_name = reply["tool"]
        if tool_name not in tools:
            raise ValueError(f"Unknown tool: {tool_name}")
        observation = tools[tool_name](**reply.get("args", {}))
        history.append({"role": "tool", "name": tool_name, "content": str(observation)})
    raise RuntimeError("Agent exceeded max_steps budget")`
      },
      resources: [
        { title: 'Building Production RAG & Evals', creatorOrSource: 'Hamel Husain / Jason Liu (YouTube)', url: 'https://www.youtube.com/results?search_query=production+RAG+evals+reranking+hybrid+search', kind: 'youtube' },
        { title: 'AI Agents & Structured Tool Calling', creatorOrSource: 'DeepLearningAI / Anthropic / Google (YouTube)', url: 'https://www.youtube.com/results?search_query=building+effective+AI+agents+tool+calling', kind: 'youtube' },
        { title: 'Gemini API Function Calling Docs', creatorOrSource: 'Google AI for Developers', url: 'https://ai.google.dev/gemini-api/docs/function-calling', kind: 'docs' }
      ]
    },
    {
      id: 'aiml-finetuning-lora',
      trackId: 'ai-ml',
      tier: 'pro-mastery',
      order: 8,
      title: 'Fine-Tuning, LoRA & Quantization',
      subtitle: 'PEFT low-rank adapters, QLoRA, and INT4/FP8 inference trade-offs',
      required: false,
      estimatedMinutes: 30,
      prerequisites: ['aiml-transformers'],
      summary:
        'Prompting and RAG solve knowledge gaps, whereas fine-tuning teaches consistent output style, domain schemas, or latency-critical small models. Low-Rank Adaptation (LoRA) freezes base weights and trains tiny rank-decomposed matrices (`A @ B`), cutting trainable parameters by 99% and enabling single-GPU fine-tuning when combined with 4-bit quantization (QLoRA).',
      keyPoints: [
        'Exhaust prompt engineering, few-shot examples, and RAG before fine-tuning—fine-tuning is poor for injecting volatile facts.',
        'LoRA decomposes weight updates `ΔW = B @ A` where rank `r` (8–64) << hidden dimension `d`.',
        'Quantization (FP16 -> INT8/INT4 AWQ) shrinks memory bandwidth bottlenecks that dominate single-user LLM decoding speed.'
      ],
      codeExample: {
        language: 'python',
        filename: 'lora_linear.py',
        code: `import torch
import torch.nn as nn

class LoRALinear(nn.Module):
    def __init__(self, base: nn.Linear, rank: int = 8, alpha: int = 16) -> None:
        super().__init__()
        self.base = base
        self.base.weight.requires_grad_(False)
        self.scale = alpha / rank
        self.lora_a = nn.Parameter(torch.randn(base.in_features, rank) * 0.01)
        self.lora_b = nn.Parameter(torch.zeros(rank, base.out_features))

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        # Output equals frozen base projection + scaled low-rank adapter update
        return self.base(x) + (x @ self.lora_a @ self.lora_b) * self.scale`
      },
      proTip: {
        title: 'Initialize LoRA Matrix `B` to Zero',
        body: 'Initializing `lora_a` with small Gaussian noise and `lora_b` to exact zeros guarantees `ΔW = 0` at step 0, so fine-tuning begins from the exact pre-trained model behavior without random initial corruption.'
      },
      skillsChecklist: [
        { id: 'aiml-ft-1', label: 'Decide systematically between prompting, RAG, and fine-tuning for a given problem' },
        { id: 'aiml-ft-2', label: 'Compute LoRA parameter count savings (`r * (in + out)` vs `in * out`)' },
        { id: 'aiml-ft-3', label: 'Merge LoRA weights (`W + scale * A @ B`) into base weights for zero-latency inference' },
        { id: 'aiml-ft-4', label: 'Explain how 4-bit quantization (NF4/AWQ) reduces VRAM and speeds up memory-bound decoding' }
      ],
      definitions: [
        { term: 'PEFT / LoRA', definition: 'Parameter-Efficient Fine-Tuning freezing pre-trained weights while optimizing small low-rank adapter matrices.' },
        { term: 'QLoRA', definition: 'Backpropagating LoRA adapter gradients through a 4-bit quantized frozen base model to fine-tune large LLMs on consumer GPUs.' },
        { term: 'Weight Merging', definition: 'Adding `(A @ B) * (alpha / r)` directly into the base linear weight after training so inference adds zero extra latency.' },
        { term: 'Quantization', definition: 'Mapping high-precision FP16/BF16 weights into compact INT8/INT4 representations to shrink VRAM and bandwidth.' }
      ],
      quiz: [
        {
          question: 'When is RAG a better choice than fine-tuning an LLM?',
          options: [
            'When you need to teach a compact model a strict JSON formatting style',
            'When the knowledge changes daily, requires source citations, or enforces per-user permissions',
            'When you want to remove all context tokens from prompts',
            'When base model weights are unavailable'
          ],
          correctIndex: 1,
          explanation: 'RAG excels at dynamic, private, verifiable knowledge with permissions and citations.'
        },
        {
          question: 'For a `4096 x 4096` weight matrix (~16.7M params), roughly how many trainable parameters does a rank `r = 8` LoRA adapter introduce?',
          options: [
            '~16.7M params',
            '`8 * (4096 + 4096) = 65,536` params (~0.4% of base)',
            '8 params',
            '~8.3M params'
          ],
          correctIndex: 1,
          explanation: 'LoRA replaces `d_in * d_out` with two thin matrices `d_in * r` and `r * d_out`.'
        },
        {
          question: 'Why can LoRA adapters be served at ZERO extra runtime latency compared to the unadapted base model?',
          options: [
            'LoRA deletes the attention layer',
            'Because `W*x + s*(A@B)*x = (W + s*(A@B))*x`, adapters can be merged linearly into `W` before deployment',
            'GPUs ignore LoRA layers during forward pass',
            'LoRA runs only on the tokenizer'
          ],
          correctIndex: 1,
          explanation: 'Linearity lets you fold the trained low-rank delta directly into the base weights after training.'
        },
        {
          question: 'Why does 4-bit weight quantization speed up single-stream autoregressive token generation?',
          options: [
            'It halves vocabulary size',
            'Single-batch decoding is memory-bandwidth bound loading model weights from VRAM per token; 4-bit weights transfer 4x fewer bytes than FP16',
            'It skips positional encodings',
            'It removes softmax'
          ],
          correctIndex: 1,
          explanation: 'Generating 1 token reads all model weights from HBM/VRAM; smaller quantized weights transfer proportionally faster.'
        }
      ],
      exercise: {
        title: 'Merge Trained LoRA Adapter Into Base Linear Layer',
        prompt: 'Write `merge_lora(base_weight, lora_a, lora_b, alpha, rank)` returning the single merged weight matrix `W_merged` matching `nn.Linear` weight shape `(out_features, in_features)`.',
        language: 'python',
        starterCode: `import torch

def merge_lora(
    base_weight: torch.Tensor,
    lora_a: torch.Tensor,
    lora_b: torch.Tensor,
    alpha: int,
    rank: int,
) -> torch.Tensor:
    # base_weight: (out, in), lora_a: (in, r), lora_b: (r, out)
    pass`,
        hint: 'Notice `x @ lora_a @ lora_b` computes `(lora_a @ lora_b).T @ x^T`; transpose `(lora_a @ lora_b).T` before adding to `base_weight`.',
        solutionCode: `import torch

def merge_lora(
    base_weight: torch.Tensor,
    lora_a: torch.Tensor,
    lora_b: torch.Tensor,
    alpha: int,
    rank: int,
) -> torch.Tensor:
    scale = alpha / rank
    delta = (lora_a @ lora_b).transpose(0, 1) * scale
    return base_weight + delta`
      },
      resources: [
        { title: 'LoRA & QLoRA Fine-Tuning Explained', creatorOrSource: 'Umar Jamil / Sam Witteveen (YouTube)', url: 'https://www.youtube.com/results?search_query=LoRA+QLoRA+fine+tuning+explained+math', kind: 'youtube' },
        { title: 'LLM Quantization (AWQ, GPTQ, GGUF) Explained', creatorOrSource: 'Maarten Grootendorst / Umar Jamil (YouTube)', url: 'https://www.youtube.com/results?search_query=LLM+quantization+4bit+INT4+explained', kind: 'youtube' },
        { title: 'Hugging Face PEFT LoRA Docs', creatorOrSource: 'Hugging Face', url: 'https://huggingface.co/docs/peft/conceptual_guides/lora', kind: 'docs' }
      ]
    }
  ]
};
