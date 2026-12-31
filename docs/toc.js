const tocHeadings = 'h1,h2,h3';

$(function () {
    let $toc = $('[data-toc]');
    if (!$toc.data('tocInitialized')) {
        $toc.data('tocInitialized', true);
        $toc.empty();

        $toc.toc({
            headings: tocHeadings,
        });

        $toc.find("a[href^='#']").each(function () {
            var id = decodeURIComponent(this.getAttribute('href').slice(1));
            var $target = $(document.getElementById(id));

            if (!id || id.indexOf('logo') === 0 || id.indexOf('toc-') === 0 || !$target.is(tocHeadings)) {
                $(this).closest('li').remove();
            }
        });
    }

    const sidebarEl = document.getElementById('toc-sidebar');
    if (!sidebarEl) {
        return;
    }

    const isMobile = () => window.matchMedia('(max-width: 575.98px)').matches;

    const hideSidebar = () => {
        if (sidebarEl.classList.contains('show')) {
            bootstrap.Collapse.getOrCreateInstance(sidebarEl).hide();
        }
    };

    const hideMobileSidebar = () => {
        if (isMobile() && sidebarEl.classList.contains('show')) {
            bootstrap.Collapse.getOrCreateInstance(sidebarEl).hide();
        }
    };

    // Close when tapping a TOC link on mobile
    $toc.on('click', 'a', hideMobileSidebar);

    // Close when tapping outside the sidebar, toggle button, or hyperlinks inside .page-main.
    document.addEventListener('click', (event) => {
        if (!sidebarEl.classList.contains('show')) {
            return;
        }

        if (event.target.closest('.page-main a')) {
            return;
        }

        if (!sidebarEl.contains(event.target) && !event.target.closest('.sidebar-toggle')) {
            hideSidebar();
        }
    });

    // Close on Escape
    document.addEventListener('keyup', (event) => {
        if (event.key === 'Escape') {
            hideSidebar();
        }
    });
});
