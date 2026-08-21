(() => {
  const routes = {
    landing: 'landingpage.html',
    onboarding: 'company_onboarding_setup.html',
    login: 'login.html',
    dashboard: 'admin_dashboard.html',
    projects: 'kanban_board.html',
    members: 'member_management.html',
    activity: 'activity_log.html',
    reports: 'report_page.html',
    backlog: 'personal_backlog.html',
    task: 'task_detailView.html',
    admin: 'admin_dashboard.html',
    platform: 'Management_platfrom.html'
  };

  const go = (route) => {
    window.location.href = routes[route];
  };

  const labelFor = (element) => element.textContent.trim().toLowerCase().replace(/\s+/g, ' ');

  const routeForLabel = (label) => {
    if (label.includes('log in') || label.includes('login')) return 'login';
    if (label.includes('start free trial') || label.includes('create your organization')) return 'onboarding';
    if (label.includes('register company')) return 'login';
    if (label.includes('register here')) return 'onboarding';
    if (label === 'dashboard') return 'dashboard';
    if (label === 'projects' || label === 'intranet hub') return 'projects';
    if (label === 'members') return 'members';
    if (label === 'activity') return 'activity';
    if (label === 'reports' || label.includes('organization reports')) return 'reports';
    if (label === 'my tasks' || label === 'backlog') return 'backlog';
    if (label.includes('view all')) return 'backlog';
    if (label === 'settings' || label.includes('admin')) return 'admin';
    if (label.includes('create task') || label.includes('proj-') || label.includes('implement analytics')) return 'task';
    return null;
  };

  document.addEventListener('DOMContentLoaded', () => {
    const page = window.location.pathname.split(/[\\/]/).pop().toLowerCase();
    const isMarketingPage = page === 'landingpage.html' || page === 'management_platfrom.html';

    document.querySelectorAll('a[href="#"]').forEach((link) => {
      const label = labelFor(link);
      const route = routeForLabel(label);
      if (route) {
        link.href = routes[route];
      } else if (label.includes('taskflow')) {
        link.href = isMarketingPage ? routes.landing : routes.dashboard;
      } else if (label === 'features' || label === 'pricing' || label === 'use cases' || label === 'about') {
        link.href = routes.landing;
      } else if (label === 'forgot password?') {
        link.href = routes.login;
      } else {
        link.href = isMarketingPage ? routes.landing : routes.dashboard;
      }
    });

    document.querySelectorAll('button').forEach((button) => {
      const label = labelFor(button);
      const route = page === 'login.html' && (label === 'log in' || label === 'login')
        ? 'admin'
        : routeForLabel(label);
      if (route) {
        button.addEventListener('click', (event) => {
          event.preventDefault();
          go(route);
        });
      }
    });

    document.querySelectorAll('form').forEach((form) => {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        go(page === 'company_onboarding_setup.html' ? 'login' : 'admin');
      });
    });
  });
})();
