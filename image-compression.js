// 原生图片压缩实现
class ImageCompression {
    static async compress(file, options = {}) {
        return new Promise((resolve, reject) => {
            const defaultOptions = {
                maxSizeMB: 10,
                maxWidthOrHeight: 1920,
                initialQuality: 0.8,
                fileType: file.type,
                onProgress: () => {}
            };

            const opts = { ...defaultOptions, ...options };
            
            // 验证文件类型
            if (!file.type.startsWith('image/')) {
                reject(new Error('不是有效的图片文件'));
                return;
            }

            const img = new Image();
            const reader = new FileReader();

            reader.onload = (e) => {
                img.src = e.target.result;
                
                img.onload = () => {
                    // 计算新尺寸
                    const [newWidth, newHeight] = this.calculateNewDimensions(
                        img.width, 
                        img.height, 
                        opts.maxWidthOrHeight
                    );

                    // 创建canvas并绘制图片
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    
                    canvas.width = newWidth;
                    canvas.height = newHeight;
                    
                    ctx.drawImage(img, 0, 0, newWidth, newHeight);
                    
                    // 尝试不同质量进行压缩
                    this.tryCompress(
                        canvas, 
                        opts, 
                        file, 
                        opts.initialQuality, 
                        resolve, 
                        reject
                    );
                };
                
                img.onerror = () => {
                    reject(new Error('无法加载图片'));
                };
            };
            
            reader.onerror = () => {
                reject(new Error('无法读取文件'));
            };
            
            reader.readAsDataURL(file);
        });
    }

    static calculateNewDimensions(width, height, maxDimension) {
        if (maxDimension <= 0 || width <= maxDimension && height <= maxDimension) {
            return [width, height];
        }

        const ratio = Math.min(maxDimension / width, maxDimension / height);
        return [Math.round(width * ratio), Math.round(height * ratio)];
    }

    static async tryCompress(canvas, opts, originalFile, quality, resolve, reject) {
        try {
            opts.onProgress(0.5); // 压缩中
            
            const mimeType = this.getMimeType(opts.fileType, originalFile.type);
            const dataURL = canvas.toDataURL(mimeType, quality);
            const file = this.dataURLtoFile(dataURL, originalFile.name, mimeType);
            
            opts.onProgress(0.8); // 压缩完成
            
            // 检查文件大小
            if (file.size > opts.maxSizeMB * 1024 * 1024 && quality > 0.1) {
                // 文件太大，降低质量重试
                setTimeout(() => {
                    this.tryCompress(canvas, opts, originalFile, quality - 0.1, resolve, reject);
                }, 100);
            } else {
                opts.onProgress(1.0); // 完成
                resolve(file);
            }
        } catch (error) {
            reject(error);
        }
    }

    static getMimeType(fileType, originalType) {
        if (fileType === 'auto') {
            return originalType;
        }
        
        const typeMap = {
            'jpeg': 'image/jpeg',
            'jpg': 'image/jpeg',
            'png': 'image/png',
            'webp': 'image/webp'
        };
        
        return typeMap[fileType.toLowerCase()] || originalType;
    }

    static dataURLtoFile(dataURL, fileName, mimeType) {
        const arr = dataURL.split(',');
        const mime = arr[0].match(/:(.*?);/)[1];
        const bstr = atob(arr[1]);
        let n = bstr.length;
        const u8arr = new Uint8Array(n);

        while (n--) {
            u8arr[n] = bstr.charCodeAt(n);
        }

        return new File([u8arr], fileName, { type: mimeType || mime });
    }

    static formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
}

// 全局暴露
window.imageCompression = ImageCompression.compress.bind(ImageCompression);
window.ImageCompression = ImageCompression;