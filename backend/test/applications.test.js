import 'dotenv/config';
import mongoose from 'mongoose';
import request from 'supertest';
import { expect } from 'chai';
import app from '../src/app.js';
import User from '../src/models/User.js'
import Application from '../src/models/Application.js'


describe('Job Tracker API', () => {
    let token;
    let applicationId;
    before(async () => {
        await mongoose.connect('mongodb://localhost:27017/job-tracker-test');
        await User.deleteMany({});
        await Application.deleteMany({});
    })

    it('shoulf registerd a new user', async () => {
        const res = await request(app).post('/api/auth/register').send({
            name: "Test User",
            email: 'test@example.com',
            password: 'password123',
        });
        expect(res.status).to.equal(201)
        expect(res.body).to.have.property('token');
        token = res.body.token;
    })

    it('should reject unauthorized access', async () => {
        const res = await request(app)
            .get('/api/applications');
        expect(res.status).to.equal(401)
    })

    it('creating new application', async () => {
        const res = await (request(app)
            .post('/api/applications'))
            .set('Authorization', `Bearer ${token}`)
            .send({
                company: 'Bpost',
                position: 'Sorteerder'
            })
        expect(res.status).to.equal(201)
        expect(res.body.company).to.equal('Bpost')
        applicationId = res.body._id
    })

    it('get all application', async () => {
        const res = await request(app)
            .get('/api/applications')
            .set('Authorization', `Bearer ${token}`)

        expect(res.status).to.equal(200);
        expect(res.body).to.be.an('array');
        expect(res.body).to.have.lengthOf(1);
        expect(res.body[0].company).to.equal('Bpost');
    })

    it('should filter applications by search query', async () => {
        const res = await request(app)
            .get(`/api/applications?search=bpost`)
            .set('Authorization', `Bearer ${token}`);

        expect(res.status).to.equal(200);
        expect(res.body).to.have.lengthOf(1);
        expect(res.body[0].company).to.equal('Bpost');
    })

    it('update application', async () => {
        const res = await request(app)
            .put(`/api/applications/${applicationId}`)
            .set('Authorization', `Bearer ${token}`)
            .send({ status: 'Interview' })
        expect(res.status).to.equal(200)
        expect(res.body.status).to.equal('Interview')
    })

    it('delete application', async () => {
        const res = await request(app)
            .delete(`/api/applications/${applicationId}`)
            .set('Authorization', `Bearer ${token}`)
        expect(res.status).to.equal(200)
    })

    it('should return 400 when required fileds are missing', async () => {
        const res = await request(app)
        .post('/api/applications')
        .set('Authorization', `Bearer ${token}`)
        .send({})
        expect(res.status).to.equal(400);
    })

    after(async () => {
        await mongoose.connection.close();
    })
});
