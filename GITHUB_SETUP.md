# راهنمای تنظیم GitHub Projects Integration

## تنظیمات اولیه

### 1. ویرایش فایل Config

فایل `src/config/github.ts` را باز کنید و تنظیمات را انجام دهید:

```typescript
export const githubConfig: GitHubConfig = {
  username: 'ItsOrv', // 👈 نام کاربری GitHub خود را وارد کنید
  ignoreRepos: [
    // 👇 Repository هایی که نمی‌خواهید نمایش داده شوند
    'old-project',
    'test-repo',
    'private-backup',
  ],
  manualProjects: [
    // 👇 پروژه‌های دستی (اختیاری)
    {
      id: 'custom-project-1',
      title: 'My Custom Project',
      description: 'This is a detailed description of my custom project...',
      shortDescription: 'A custom project description',
      githubUrl: 'https://github.com/ItsOrv/custom-project',
      liveUrl: 'https://custom-project.com', // اختیاری
      category: 'web-development', // یا 'telegram-bot', 'cybersecurity', 'ai-ml'
      technologies: ['React', 'TypeScript', 'Node.js'],
      featured: true, // آیا در featured projects نمایش داده شود؟
      status: 'completed', // یا 'in-progress', 'planned'
    },
  ],
  updateInterval: 60 * 60 * 1000, // هر 1 ساعت (می‌توانید تغییر دهید)
}
```

### 2. دسته‌بندی‌های موجود

- `web-development` - پروژه‌های وب
- `telegram-bot` - ربات‌های تلگرام
- `cybersecurity` - امنیت سایبری
- `ai-ml` - هوش مصنوعی و یادگیری ماشین

### 3. نحوه کار

1. **دریافت خودکار**: سیستم هر 1 ساعت (یا طبق `updateInterval`) پروژه‌های GitHub را بررسی می‌کند
2. **Cache**: نتایج در localStorage ذخیره می‌شوند تا از API کمتر استفاده شود
3. **Merge**: پروژه‌های GitHub با پروژه‌های دستی و static merge می‌شوند
4. **اولویت**: پروژه‌های static > manual > GitHub

### 4. ویژگی‌های خودکار

- ✅ **Category Detection**: بر اساس topics و description
- ✅ **Technologies**: از language و topics استخراج می‌شوند
- ✅ **Status**: بر اساس آخرین push (90+ روز = completed)
- ✅ **Featured**: پروژه‌هایی با 5+ stars یا 2+ forks
- ✅ **Image**: از Open Graph GitHub استفاده می‌شود
