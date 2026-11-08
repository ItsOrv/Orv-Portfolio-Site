# GitHub Projects Integration

این سیستم به صورت خودکار پروژه‌های public شما از GitHub را دریافت کرده و به صفحه Projects اضافه می‌کند.

## تنظیمات

فایل `src/config/github.ts` را ویرایش کنید:

```typescript
export const githubConfig: GitHubConfig = {
  username: 'ItsOrv', // نام کاربری GitHub شما
  ignoreRepos: [
    // نام repository هایی که نمی‌خواهید نمایش داده شوند
    'old-project',
    'test-repo',
  ],
  manualProjects: [
    // پروژه‌های دستی که می‌خواهید اضافه کنید
    {
      id: 'custom-project',
      title: 'Custom Project',
      description: 'Full description',
      shortDescription: 'Short description',
      githubUrl: 'https://github.com/user/repo',
      liveUrl: 'https://example.com', // اختیاری
      category: 'web-development',
      technologies: ['React', 'TypeScript'],
      featured: true, // اختیاری
      status: 'completed', // اختیاری
    },
  ],
  updateInterval: 60 * 60 * 1000, // هر 1 ساعت (می‌توانید تغییر دهید)
}
```

## ویژگی‌ها

### ✅ دریافت خودکار
- هر 1 ساعت (قابل تنظیم) پروژه‌های GitHub بررسی می‌شوند
- فقط پروژه‌های public نمایش داده می‌شوند
- پروژه‌های archived یا disabled نادیده گرفته می‌شوند

### ✅ Cache
- نتایج در localStorage ذخیره می‌شوند
- در صورت وجود cache معتبر، از API استفاده نمی‌شود
- دکمه Refresh برای به‌روزرسانی دستی

### ✅ Ignore List
