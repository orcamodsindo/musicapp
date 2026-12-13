(function () {
        var dialog = document.getElementById('qris-dialog');
        document.getElementById('btn-full').addEventListener('click', function () {
          if (typeof dialog.showModal === 'function') dialog.showModal();
        });
        document.getElementById('btn-close').addEventListener('click', function () {
          dialog.close();
        });
        dialog.addEventListener('click', function (e) {
          if (e.target === dialog) dialog.close();
        });
      })();

