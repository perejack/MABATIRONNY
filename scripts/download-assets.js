const https = require('https');
const fs = require('fs');
const path = require('path');

const assets = [
  {
    url: 'https://mabatirollingmills.co.ke/wp-content/uploads/2024/04/Home-stick-1.jpg',
    filename: 'hero-banner-products.jpg'
  },
  {
    url: 'https://via.placeholder.com/800x600',
    filename: 'placeholder-800x600.png'
  },
  {
    url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwosD11MNK0pbu2IaVJzSQVi7zX5XBmGygug&s',
    filename: 'color-coating-process.jpg'
  },
  {
    url: 'https://mabati.com/wp-content/uploads/2021/06/COVERMAX-2-300x225.jpg',
    filename: 'profiling-process.jpg'
  },
  {
    url: 'https://imarishamabati.co.ke/wp-content/uploads/2018/11/Ridge-cap-2-570x570.jpg',
    filename: 'ridges-manufacturing.jpg'
  },
  {
    url: 'https://mabati.com/wp-content/uploads/2018/10/MRM-Factory-1-1024x683.jpg',
    filename: 'packaging-delivery.jpg'
  },
  {
    url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPefvkyhUYKF1sqqpQo9f1OsWAGH72vFJqjQ&s',
    filename: 'manufacturing-facility.jpg'
  },
  {
    url: 'https://images.unsplash.com/photo-1494891848038-7bd202a2afeb?auto=format&fit=crop&q=80&w=800',
    filename: 'contact-hero.jpg'
  },
  {
    url: 'https://cdn.standardmedia.co.ke/images/wysiwyg/images/rVGzC1RSuiJ1NTdQBmZvA7yNuUjfrlmyL5ynJL07.jpg',
    filename: 'about-hero.jpg'
  },
  {
    url: 'https://mabati.com/wp-content/uploads/2021/06/quality-control-2-1-1024x683.jpg',
    filename: 'mrm-manufacturing-equipment.jpg'
  },
  {
    url: 'https://mabati.com/wp-content/uploads/2021/06/DUMUZAS-4-300x225.jpg',
    filename: 'product-box-profile.jpg'
  },
  {
    url: 'https://mabati.com/wp-content/uploads/2021/06/VERSATILE-5-300x225.jpg',
    filename: 'product-versatile.jpg'
  },
  {
    url: 'https://mabati.com/wp-content/uploads/2021/06/ROMANTILE-2-300x225.jpg',
    filename: 'product-romantile.jpg'
  },
  {
    url: 'https://mabati.com/wp-content/uploads/2021/06/Resincot-300x225.jpg',
    filename: 'product-corrugated.jpg'
  },
  {
    url: 'https://mabati.com/wp-content/uploads/2018/10/DUMUZAS-2-300x225.jpg',
    filename: 'product-mrm-alu-zinc.jpg'
  },
  {
    url: 'https://mabati.com/wp-content/uploads/2021/06/ORIENTILE-2-300x225.jpg',
    filename: 'product-mrm-roman-tile.jpg'
  },
  {
    url: 'https://pbs.twimg.com/media/GDndyN3XYAEU_0j.jpg',
    filename: 'hero-main.jpg'
  }
];

const downloadDir = path.join(__dirname, '..', 'public', 'assets', 'images');

if (!fs.existsSync(downloadDir)) {
  fs.mkdirSync(downloadDir, { recursive: true });
}

const download = (asset) => {
  return new Promise((resolve, reject) => {
    const filePath = path.join(downloadDir, asset.filename);
    const file = fs.createWriteStream(filePath);

    // Some URLs might be http, some https. This handles both.
    const protocol = asset.url.startsWith('https') ? https : require('http');

    const request = protocol.get(asset.url, (response) => {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        // Handle redirect
        const redirectUrl = new URL(response.headers.location, asset.url).href;
        download({ ...asset, url: redirectUrl }).then(resolve).catch(reject);
        request.abort();
        return;
      }

      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download ${asset.url}: Status Code ${response.statusCode}`));
        return;
      }

      response.pipe(file);

      file.on('finish', () => {
        file.close(() => {
          const localPath = `/assets/images/${asset.filename}`;
          console.log(`Downloaded ${asset.url} to ${localPath}`);
          resolve({ oldUrl: asset.url, newPath: localPath });
        });
      });
    });

    request.on('error', (err) => {
      fs.unlink(filePath, () => {}); // Delete the file async
      reject(new Error(`Error downloading ${asset.url}: ${err.message}`));
    });
  });
};

const downloadAll = async () => {
  console.log('--- Starting Asset Download ---');
  const downloadPromises = assets.map(asset => download(asset));

  const results = await Promise.allSettled(downloadPromises);

  const urlMapping = {};
  let successfulCount = 0;
  let failedCount = 0;

  results.forEach(result => {
    if (result.status === 'fulfilled') {
      urlMapping[result.value.oldUrl] = result.value.newPath;
      successfulCount++;
    } else {
      console.error(result.reason.message);
      failedCount++;
    }
  });

  console.log('\n--- Download Complete ---');
  console.log(`${successfulCount} files downloaded successfully.`);
  if (failedCount > 0) {
    console.log(`${failedCount} files failed to download.`);
  }
  console.log('\n--- URL Mapping ---');
  console.log(JSON.stringify(urlMapping, null, 2));
  console.log('\n-------------------');
};

downloadAll();
