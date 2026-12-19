(function () {
  'use strict';

  var days = Array.prototype.slice.call(document.querySelectorAll('[data-plan-day]'));
  days.forEach(function (button) {
    button.addEventListener('click', function () {
      days.forEach(function (day) {
        var active = day === button;
        day.setAttribute('aria-pressed', String(active));
        document.getElementById(day.getAttribute('aria-controls')).hidden = !active;
      });
    });
  });

  var apps = {
    together: {
      name: 'Together',
      title: 'Who’s on pickup today?',
      description: 'See school, work, appointments, and who’s handling pickup in one shared family calendar.',
      link: '#sample-plan',
      action: 'Try the sample plan',
      note: 'Together is in development.'
    },
    notes: {
      name: 'Notes',
      title: 'Keep that thought.',
      description: 'Save a quote, start a list, or sketch alongside a note. Your notes stay in this browser.',
      link: '../notebook/',
      layout: 'preview-note',
      sample: '<aside>Notes<p>Books to find</p><p>Garden corner</p></aside><article><h4>Garden corner</h4><p>A quiet place to read and draw.</p><p>A small bench, a few plants and room for ideas.</p></article>'
    },
    draw: {
      name: 'Draw',
      title: 'Sketch it while it’s fresh.',
      description: 'Work out how a room might fit together, try a quick diagram, or doodle for a few minutes.',
      link: '../drawing/',
      layout: 'preview-draw',
      sample: '<canvas width="380" height="178"></canvas><aside><span>✎</span><span>◯</span><span>↶</span></aside>'
    },
    sudoku: {
      name: 'Sudoku',
      title: 'A few quiet squares.',
      description: 'Start with a four-by-four puzzle or work through a full grid at your own pace.',
      link: '../sudoku/',
      layout: 'preview-game',
      sample: '<div class="preview-board">' + cells(['1', '', '3', '4', '', '4', '', '2', '2', '', '4', '', '4', '3', '', '1']) + '</div>' +
        '<div class="preview-choices">' + cells(['1', '2', '3', '4']) + '</div>'
    },
    maths: {
      name: 'Maths',
      title: 'Five sums at a time.',
      description: 'Practise arithmetic in short rounds. Count with dots when you need a hand.',
      link: '../sums/',
      layout: 'preview-game',
      sample: '<p>☆ ☆ ☆ ☆ ☆</p><p>Sum 1 of 5</p><p class="preview-equation">8 + 7 = ?</p>' +
        '<div class="preview-choices">' + cells(['13', '15', '16', '17']) + '</div>'
    },
    match: {
      name: 'Match',
      title: 'Find what goes together.',
      description: 'Pair sums, numbers, or clock faces with their answers.',
      link: '../match/',
      layout: 'preview-game',
      sample: '<p>Match the sums</p><div class="preview-pairs">' +
        cells(['4 + 8', '7', '3 + 4', '12', '6 + 3', '11', '5 + 6', '9']) + '</div>'
    },
    words: {
      name: 'Words',
      title: 'Read a little. Spell a little.',
      description: 'Read short passages or build a word from a clue in your selected language.',
      link: '../words/',
      layout: 'preview-game',
      sample: '<h4>What do you read?</h4><p>_ _ _ _</p><div class="preview-choices">' + cells(['O', 'K', 'B', 'O']) + '</div>'
    },
    clock: {
      name: 'Clock',
      title: 'Time at a glance.',
      description: 'See the time and date from the analogue clock on your launcher.',
      link: '../',
      action: 'Open launcher',
      layout: 'preview-clock',
      sample: '<div class="clock-face">' + cells(['12', '3', '6', '9']) + '<i></i><i></i></div><p>Monday, 23 November</p>'
    },
    calendar: {
      name: 'Calendar',
      title: 'See the month ahead.',
      description: 'Check which day a date falls on, or browse to another month from the launcher.',
      link: '../',
      action: 'Open launcher',
      layout: 'preview-month',
      sample: '<h4>‹ &ensp; November 2026 &ensp; ›</h4><div><b>M</b><b>T</b><b>W</b><b>T</b><b>F</b><b>S</b><b>S</b>' + calendar() + '</div>'
    },
    settings: {
      name: 'Settings',
      title: 'Set it up your way.',
      description: 'Choose a language, change the orientation, and adjust what you see on the launcher.',
      link: '../settings/',
      layout: 'preview-settings',
      sample: '<h4>Language</h4><p><span>App language</span><strong>English ⌄</strong></p><h4>Display</h4><p><span>Orientation</span><strong>Auto ⌄</strong></p><p><span>Clock</span><strong>On</strong></p><p><span>Calendar</span><strong>On</strong></p>'
    }
  };

  function cells(values) {
    return values.map(function (value) { return '<span>' + value + '</span>'; }).join('');
  }

  function calendar() {
    var days = cells(['', '', '', '', '', '']);
    for (var date = 1; date <= 30; date += 1) {
      days += date === 23 ? '<b class="today">23</b>' : '<span>' + date + '</span>';
    }
    return days;
  }

  var picker = document.querySelector('.app-picker');
  var buttons = Array.prototype.slice.call(picker.querySelectorAll('[data-app]'));
  var feature = document.querySelector('.feature');
  var name = document.getElementById('feature-app');
  var title = document.getElementById('feature-title');
  var description = document.getElementById('feature-description');
  var note = document.getElementById('feature-note');
  var action = document.getElementById('feature-action');
  var actionLabel = document.getElementById('feature-action-label');
  var actionArrow = document.getElementById('feature-action-arrow');
  var samplePlan = document.getElementById('sample-plan');
  var screen = document.getElementById('app-screen');

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      if (button.getAttribute('aria-pressed') === 'true') { return; }
      var key = button.getAttribute('data-app');
      var app = apps[key];
      var isPlanner = key === 'together';
      buttons.forEach(function (other) { other.setAttribute('aria-pressed', String(button === other)); });
      feature.setAttribute('data-feature', key);
      name.textContent = app.name;
      title.textContent = app.title;
      description.textContent = app.description;
      note.hidden = !app.note;
      note.textContent = app.note || '';
      action.href = app.link;
      actionLabel.textContent = app.action || 'Open ' + app.name;
      actionArrow.textContent = isPlanner ? '→' : '↗';
      samplePlan.hidden = !isPlanner;
      screen.hidden = isPlanner;
      if (!isPlanner) {
        screen.innerHTML = '<header class="screen-bar"><strong>' + app.name +
          '</strong><span>Preview</span></header><div class="preview-body ' + app.layout + '">' + app.sample + '</div>';
        if (key === 'draw') { drawSketch(screen.querySelector('canvas')); }
      }
    });
  });

  picker.hidden = false;

  var fullscreen = document.getElementById('fullscreen');
  Array.prototype.forEach.call(document.querySelectorAll('a[href="#fullscreen"]'), function (link) {
    link.addEventListener('click', function () {
      fullscreen.open = true;
    });
  });
  function showFullscreenFromLink() {
    if (location.hash === '#fullscreen' || location.hash === '#kindle-package') {
      fullscreen.open = true;
    }
  }
  window.addEventListener('hashchange', showFullscreenFromLink);
  showFullscreenFromLink();

  function drawSketch(canvas) {
    var sketch = canvas.getContext('2d');
    if (!sketch) { return; }
    var paths = [
      [[76, 148], [87, 86], [123, 80], [132, 134], [76, 148]],
      [[78, 114], [126, 106], [129, 117], [77, 125]],
      [[91, 87], [77, 54], [72, 39], [76, 27], [87, 37], [93, 60], [97, 82]],
      [[105, 83], [108, 57], [128, 28], [139, 20], [142, 31], [128, 50], [114, 59]],
      [[101, 82], [94, 58], [94, 37], [100, 18], [111, 29], [109, 49]],
      [[159, 146], [187, 131], [204, 132], [180, 146], [159, 146]],
      [[184, 141], [196, 159], [202, 158], [196, 139]],
      [[229, 72], [294, 61], [325, 128], [261, 143], [229, 72]],
      [[245, 86], [296, 75]], [[250, 96], [301, 85]], [[254, 107], [306, 97]],
      [[259, 117], [276, 114]], [[258, 143], [258, 149], [326, 132], [325, 128]],
      [[57, 151], [355, 151]]
    ];
    sketch.strokeStyle = '#30362d';
    sketch.lineWidth = 2.2;
    sketch.lineJoin = 'round';
    sketch.lineCap = 'round';
    paths.forEach(function (path) {
      sketch.beginPath();
      sketch.moveTo(path[0][0], path[0][1]);
      path.slice(1).forEach(function (point) { sketch.lineTo(point[0], point[1]); });
      sketch.stroke();
    });
  }
}());
