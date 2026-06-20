// 全局变量
let compressedFile = null;
let originalFile = null;

// DOM 元素
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const selectFileBtn = document.getElementById('selectFileBtn');
const qualitySlider = document.getElementById('qualitySlider');
const qualityValue = document.getElementById('qualityValue');
const maxWidth = document.getElementById('maxWidth');
const outputFormat = document.getElementById('outputFormat');
const progressArea = document.getElementById('progressArea');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const previewArea = document.getElementById('previewArea');
const originalImage = document.getElementById('originalImage');
const compressedImage = document.getElementById('compressedImage');
const originalSize = document.getElementById('originalSize');
const originalResolution = document.getElementById('originalResolution');
const compressedSize = document.getElementById('compressedSize');
const compressedResolution = document.getElementById('compressedResolution');
const compressionRatio = document.getElementById('compressionRatio');
const downloadArea = document.getElementById('downloadArea');
const downloadBtn = document.getElementById('downloadBtn');
const compressAnotherBtn = document.getElementById('compressAnotherBtn');

// 初始化事件监听
function init() {
    // 文件选择
    selectFileBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', handleFileSelect);
    
    // 拖放功能
    uploadArea.addEventListener('dragover', handleDragOver);
    uploadArea.addEventListener('dragleave', handleDragLeave);
    uploadArea.addEventListener('drop', handleDrop);
    
    // 质量滑块
    qualitySlider.addEventListener('input', () => {
        qualityValue.textContent = `${qualitySlider.value}%`;
    });
    
    // 下载按钮
    downloadBtn.addEventListener('click', downloadCompressedImage);
    
    // 压缩另一张
    compressAnotherBtn.addEventListener('click', resetToUploadState);
}

// 文件拖拽处理
function handleDragOver(e) {
    e.preventDefault();
    uploadArea.classList.add('dragover');
}

function handleDragLeave(e) {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
}

function handleDrop(e) {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        processFile(files[0]);
    }
}

// 文件选择处理
function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        processFile(file);
    }
}

// 处理选中的文件
function processFile(file) {
    if (!file.type.startsWith('image/')) {
        showNotification('请选择图片文件', 'error');
        return;
    }
    
    originalFile = file;
    
    // 显示原始图片信息
    showOriginalImage(file);
    
    // 开始压缩
    compressImage(file);
}

// 显示原始图片
function showOriginalImage(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        originalImage.src = e.target.result;
        
        // 获取图片分辨率
        const img = new Image();
        img.onload = function() {
            originalResolution.textContent = `${this.width} × ${this.height}`;
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
    
    // 显示文件大小
    originalSize.textContent = formatFileSize(file.size);
}

// 压缩图片
async function compressImage(file) {
    try {
        // 显示进度条
        progressArea.classList.remove('hidden');
        updateProgress(0);
        
        // 压缩选项
        const options = {
            maxSizeMB: 10, // 最大10MB
            maxWidthOrHeight: parseInt(maxWidth.value),
            useWebWorker: true,
            initialQuality: parseInt(qualitySlider.value) / 100,
            fileType: outputFormat.value === 'auto' ? file.type : `image/${outputFormat.value}`,
            onProgress: (progress) => {
                updateProgress(Math.round(progress * 100));
            }
        };
        
        // 使用 browser-image-compression 库进行压缩
        compressedFile = await imageCompression(file, options);
        
        // 更新进度为100%
        updateProgress(100);
        
        // 显示压缩结果
        showCompressedResult(compressedFile);
        
        // 显示下载区域
        setTimeout(() => {
            progressArea.classList.add('hidden');
            previewArea.classList.remove('hidden');
            downloadArea.classList.remove('hidden');
        }, 500);
        
        showNotification('图片压缩完成！', 'success');
        
    } catch (error) {
        console.error('压缩失败:', error);
        progressArea.classList.add('hidden');
        showNotification('压缩失败，请重试', 'error');
    }
}

// 更新进度
function updateProgress(percent) {
    progressBar.style.width = `${percent}%`;
    progressText.textContent = `${percent}%`;
}

// 显示压缩结果
function showCompressedResult(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        compressedImage.src = e.target.result;
        
        // 获取压缩后图片分辨率
        const img = new Image();
        img.onload = function() {
            compressedResolution.textContent = `${this.width} × ${this.height}`;
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
    
    // 显示文件大小和压缩率
    compressedSize.textContent = formatFileSize(file.size);
    const ratio = ((originalFile.size - file.size) / originalFile.size * 100).toFixed(1);
    compressionRatio.textContent = `${ratio}%`;
}

// 下载压缩后的图片
function downloadCompressedImage() {
    if (!compressedFile) return;
    
    const url = URL.createObjectURL(compressedFile);
    const a = document.createElement('a');
    a.href = url;
    
    // 生成文件名
    const originalName = originalFile.name.split('.').slice(0, -1).join('.');
    const extension = compressedFile.type.split('/')[1];
    a.download = `${originalName}_compressed.${extension}`;
    
    a.click();
    URL.revokeObjectURL(url);
    
    showNotification('图片已下载', 'success');
}

// 重置到上传状态
function resetToUploadState() {
    // 重置所有变量
    compressedFile = null;
    originalFile = null;
    
    // 重置UI
    fileInput.value = '';
    progressArea.classList.add('hidden');
    previewArea.classList.add('hidden');
    downloadArea.classList.add('hidden');
    
    // 清除图片
    originalImage.src = '';
    compressedImage.src = '';
    
    // 清除统计信息
    originalSize.textContent = '-';
    originalResolution.textContent = '-';
    compressedSize.textContent = '-';
    compressedResolution.textContent = '-';
    compressionRatio.textContent = '-';
}

// 格式化文件大小
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// 显示通知
function showNotification(message, type = 'info') {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 transition-all duration-300 transform translate-y-0 opacity-100`;
    
    // 设置样式
    if (type === 'success') {
        notification.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
        notification.innerHTML = `<i class="fas fa-check-circle mr-2"></i>${message}`;
    } else if (type === 'error') {
        notification.style.background = 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)';
        notification.innerHTML = `<i class="fas fa-exclamation-circle mr-2"></i>${message}`;
    } else {
        notification.style.background = 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)';
        notification.innerHTML = `<i class="fas fa-info-circle mr-2"></i>${message}`;
    }
    
    notification.style.color = 'white';
    notification.style.fontWeight = 'medium';
    
    // 添加到页面
    document.body.appendChild(notification);
    
    // 3秒后自动移除
    setTimeout(() => {
        notification.style.transform = 'translate-y-[-20px]';
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// 初始化应用
init();